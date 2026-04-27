# 열매똑똑 추첨 앱 🎯

> 서울특별시사회복지사협회 · **열매똑똑 Smart Work 2차년도 성과공유회** 행사용 40인 무작위 추첨 웹앱

빔 프로젝터에 띄워놓고 모두가 함께 보면서 진행하는 공정 추첨 도구입니다.
구글 시트의 H열에 `Y` 로 표시된 분들 중 무작위 40명을 카운트다운 → 셔플 → 동시 발표 연출로 뽑아냅니다.

---

## ✨ 특징

- **다같이 보는 추첨** — 카운트다운(3·2·1) → 셔플 연출 → 40명 동시 공개. 별도 영상이나 후보정 불필요.
- **암호학적 무작위** — `crypto.getRandomValues()` 기반 Fisher–Yates 셔플. 매 추첨마다 새 시드(SEED) 노출로 사전 조작 불가능함을 시각화.
- **포스터 디자인 톤** — 행사 포스터의 산호빛·라임·로즈 컬러와 약통(pill) 모티브를 그대로 가져온 친근한 디자인.
- **구글 시트 연동** — 기존 행사 게임 시스템(Apps Script)에 모드 파라미터만 추가하는 방식으로 비파괴 통합.
- **인쇄 대응** — `Ctrl/Cmd+P` 로 결과를 그대로 출력 가능 (인쇄용 스타일 별도 적용).

---

## 📁 파일 구조

```
.
├── index.html        # 추첨 화면 (브라우저에서 열기)
├── config.js         # ★ Apps Script URL 을 여기에 입력
├── apps_script.gs    # 구글 시트 Apps Script 코드 (게임 + 추첨 통합)
├── vercel.json       # Vercel 배포 설정
├── README.md
├── LICENSE
└── .gitignore
```

---

## 🚀 빠른 시작 (3단계)

### 1️⃣ Apps Script 준비

1. 대상 구글 시트를 엽니다.
2. **확장 프로그램 → Apps Script** 클릭.
3. `Code.gs` 의 내용을 모두 지우고 [`apps_script.gs`](./apps_script.gs) 의 코드를 붙여넣습니다.
4. 저장 (`Ctrl/Cmd + S`).
5. 우측 상단 **배포 → 새 배포 → ⚙️ → 웹 앱** 선택.
   - 설명: `추첨앱 통합 API` (자유)
   - **다음 사용자로 실행: 나**
   - **액세스 권한: 모든 사용자**
6. **배포** → 권한 승인 → **웹 앱 URL 복사** (`https://script.google.com/macros/s/.../exec`)

### 2️⃣ 설정 파일 입력

[`config.js`](./config.js) 를 열고 복사한 URL을 붙여넣습니다.

```js
window.LOTTERY_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycb.../exec',  // ← 여기
  DRAW_SIZE: 40
};
```

> `?mode=lottery` 파라미터는 앱이 자동으로 붙이므로 `.../exec` 까지만 입력합니다.

### 3️⃣ 사용

- **로컬에서 바로**: `index.html` 더블클릭 → 브라우저에서 열림
- **GitHub Pages**: 아래 [배포](#-배포) 섹션 참고
- **Vercel**: 저장소 import → 자동 배포

행사 당일 빔 프로젝터에 띄우고 우측 상단 **[추첨 시작]** 버튼 (또는 `Space` 키) 누르면 됩니다.

---

## 🖥️ 사용 방법

| 동작 | 방법 |
|---|---|
| 추첨 시작 | **[추첨 시작]** 버튼 또는 `Space` |
| 목록 새로고침 | **[목록 새로고침]** 버튼 (시트 변경 후 즉시 반영) |
| 결과 인쇄 | `Ctrl/Cmd + P` (인쇄용 스타일 자동 적용) |
| 재추첨 | 다시 **[추첨 시작]** (새 시드로 재추첨) |

---

## 🌐 배포

### A. GitHub Pages (가장 간단)

1. 이 저장소를 본인 계정으로 fork 하거나 새 repo 로 push.
2. **Settings → Pages → Source: `main` 브랜치 / 루트 (`/`)** 선택.
3. 약 1분 후 `https://<username>.github.io/<repo>/` 에서 접속 가능.

### B. Vercel

1. [Vercel](https://vercel.com) 에서 **New Project → Import Git Repository**.
2. 추가 설정 없이 **Deploy** 클릭. (`vercel.json` 이 정적 사이트로 자동 인식)
3. 배포 완료 후 발급된 URL 사용.

### C. 단순 정적 호스팅

`index.html` + `config.js` 두 파일만 있으면 어디든 작동합니다. (Netlify, Cloudflare Pages, S3 등)

---

## 🗂️ 시트 구조 요건

| 열 | 내용 | 비고 |
|---|---|---|
| A | 타임스탬프 | (게임용) |
| B | 점수 | (게임용) |
| C | 닉네임 | (게임용) |
| **D** | **성함** | **추첨 표시용** |
| **E** | **기관명** | **추첨 표시용** |
| F | 연락처 | (게임용) |
| G | 캐릭터 타입 | (게임용) |
| **H** | **참여 여부** | **`Y` 인 행만 추첨 후보가 됨** |

> H열의 표시는 정확히 `Y` (대문자) 여야 합니다. 카카오 공유 완료 시 게임 시스템이 자동으로 `Y` 를 기록합니다.

---

## ❓ 트러블슈팅

<details>
<summary><strong>"목록을 불러오지 못했습니다" 토스트가 뜹니다.</strong></summary>

- `config.js` 의 `API_URL` 이 올바른지 확인하세요.
- Apps Script 배포 시 **액세스 권한**이 **"모든 사용자"** 로 되어 있는지 확인하세요.
- 코드를 수정한 뒤에는 반드시 **새 배포** 를 만들고, 새 URL 을 다시 붙여넣어야 합니다.
</details>

<details>
<summary><strong>"대상자 부족" 으로 표시됩니다.</strong></summary>

시트 H열에 `Y` 로 표시된 인원이 40명 미만입니다. 시트를 확인하고 **[목록 새로고침]** 을 클릭하세요.
</details>

<details>
<summary><strong>SyntaxError: Identifier 'SHEET_NAME' has already been declared</strong></summary>

Apps Script 에디터에 같은 상수가 두 파일에 들어 있다는 뜻입니다. 좌측 파일 목록에서 사용하지 않는 `.gs` 파일을 삭제하고 통합된 `apps_script.gs` 코드만 남기세요.
</details>

<details>
<summary><strong>다른 인원수로 추첨하고 싶어요.</strong></summary>

`config.js` 의 `DRAW_SIZE` 값을 변경하세요. (예: `DRAW_SIZE: 20`)
</details>

<details>
<summary><strong>다른 시트를 사용하려면?</strong></summary>

`apps_script.gs` 상단의 `SHEET_NAME` 값을 변경하세요. 열 위치(D=성함, E=기관명, H=Y) 가 다르다면 `getLotteryCandidates()` 함수의 `getRange(2, 4, ..., 5)` 와 `row[0]/row[1]/row[4]` 인덱스를 조정하면 됩니다.
</details>

---

## 🔒 공정성에 대한 메모

- 추첨은 브라우저의 **Web Crypto API** (`crypto.getRandomValues()`) 가 제공하는 암호학적 의사난수 생성기를 사용합니다.
- 알고리즘은 **Fisher–Yates 셔플** — 모든 후보가 정확히 동일한 확률로 선택됩니다.
- 추첨 시작 시점에 12자리 SEED 표식이 화면에 노출되어, 동일 시드를 재현하더라도 같은 결과가 나오지 않는다는 사실 (즉 사전 조작 불가능) 을 시각적으로 보여줍니다.
- 모든 과정 (카운트다운 · 셔플 · 발표) 이 브라우저 화면에서 실시간으로 진행됩니다.

---

## 📜 라이선스

MIT License — 자유롭게 가져다 쓰세요. ([LICENSE](./LICENSE))

---

<p align="center">
  Made with 🤍 for <strong>Seoul Association of Social Workers</strong><br>
  <sub>열매똑똑 Smart Work · 2026.4.29.</sub>
</p>
