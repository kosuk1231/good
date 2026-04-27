/**
 * 추첨 앱 설정
 * ─────────────────────────────────────────────
 * 아래 API_URL 따옴표 안에 Apps Script 웹앱 URL 을 붙여넣으세요.
 *
 * 1) 구글 시트에서 확장 프로그램 → Apps Script 열기
 * 2) apps_script.gs 의 코드를 Code.gs 에 붙여넣고 저장
 * 3) 배포 → 새 배포 → 웹 앱
 *    - 다음 사용자로 실행: 나
 *    - 액세스 권한: 모든 사용자
 * 4) 발급된 URL 을 아래 API_URL 에 붙여넣기
 *    (?mode=lottery 는 앱이 자동으로 붙입니다)
 */

window.LOTTERY_CONFIG = {
  // 예: 'https://script.google.com/macros/s/AKfycb.../exec'
  API_URL: 'https://script.google.com/macros/s/AKfycbymjU2Ya09GG5bbFGwng5yqsk9bEevU-komgJxwjLZUCMxLnQmiBq2rf-RS41Jp71_MPQ/exec',

  // 추첨 인원 (필요시 변경)
  DRAW_SIZE: 40
};
