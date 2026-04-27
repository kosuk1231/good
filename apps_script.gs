/**
 * 서울특별시사회복지사협회 — 통합 Apps Script
 * ────────────────────────────────────────────────
 * 이 파일 하나로 두 가지를 모두 처리합니다.
 *  ① 40주년 행사 게임 점수 기록 / 카카오 공유 기록 (doPost, 기본 doGet)
 *  ② 추첨 앱용 후보 명단 조회 (doGet 에 ?mode=lottery)
 *
 * 추첨 앱(index.html) 의 API_URL 에는
 *   https://script.google.com/macros/s/.../exec?mode=lottery
 * 처럼 끝에 ?mode=lottery 를 붙여서 넣으세요.
 */

const SHEET_NAME = '운영데이터';

/* ════════════════════════════════════════════════════
 *  POST — 점수 기록 / 카카오 공유 기록 (기존 동작 유지)
 * ════════════════════════════════════════════════════ */
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    const data = JSON.parse(e.postData.contents);

    if (data.action === 'recordShare') {
      const rowId = parseInt(data.id, 10);
      if (rowId && rowId >= 2) {
        sheet.getRange(rowId, 8).setValue('Y');
      }
      return jsonOut({ result: 'success' });
    }

    const score = parseInt(data.score, 10) || 0;
    const rowData = [
      new Date(),
      score,
      data.nickname || '',
      data.name || '',
      data.org || '',
      data.phone || '',
      data.char_type || 'default'
    ];
    sheet.appendRow(rowData);
    const rowIndex = sheet.getLastRow();

    return jsonOut({ result: 'success', data: rowData, rowIndex: rowIndex });

  } catch (error) {
    return jsonOut({ result: 'error', error: error.toString() });
  }
}

/* ════════════════════════════════════════════════════
 *  GET — 두 가지 모드
 * ════════════════════════════════════════════════════ */
function doGet(e) {
  try {
    const mode = (e && e.parameter && e.parameter.mode) || '';
    if (mode === 'lottery') return getLotteryCandidates();
    return getRanking();
  } catch (error) {
    return jsonOut({ result: 'error', error: error.toString() });
  }
}

/* ── ① 추첨 후보 명단 ── */
function getLotteryCandidates() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    return jsonOut({ ok: true, total: 0, candidates: [] });
  }

  // D(성함)=4, E(기관명)=5, H(Y)=8 → 4번 열부터 5칸 읽기
  const range = sheet.getRange(2, 4, lastRow - 1, 5).getValues();

  const candidates = [];
  range.forEach(function (row, idx) {
    const name = String(row[0] || '').trim();              // D
    const org  = String(row[1] || '').trim();              // E
    const phone = String(row[2] || '').trim();             // F
    const flag = String(row[4] || '').trim().toUpperCase(); // H
    if (flag === 'Y' && name) {
      candidates.push({
        rowNumber: idx + 2,
        name: name,
        org: org,
        phone: phone,
        display: org ? (name + '(' + org + ')') : name
      });
    }
  });

  return jsonOut({
    ok: true,
    total: candidates.length,
    candidates: candidates,
    generatedAt: new Date().toISOString()
  });
}

/* ── ② 기존 랭킹/참가자 (기본 GET) ── */
function getRanking() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return jsonOut({ result: 'success', data: [], participantCount: 0 });
  }

  const dataRange = sheet.getRange(2, 1, lastRow - 1, 8);
  const rawData = dataRange.getValues();

  const validData = rawData.filter(function (row) {
    return row[0] !== '' && row[1] !== '';
  });
  const participantCount = validData.length;

  let formattedData = validData.map(function (row, index) {
    return {
      id: (index + 2).toString(),
      created_at: row[0],
      score: parseInt(row[1], 10) || 0,
      display_name: row[2],
      name: row[3],
      org: row[4],
      phone: row[5],
      char_type: row[6],
      share_status: row[7] || ''
    };
  });

  formattedData.sort(function (a, b) {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });

  formattedData = formattedData.map(function (item, index) {
    return Object.assign({}, item, { rank: index + 1 });
  });

  const top10 = formattedData.slice(0, 10);

  return jsonOut({
    result: 'success',
    data: top10,
    allData: formattedData,
    participantCount: participantCount
  });
}

/* ── 공통 JSON 응답 ── */
function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ── 미리보기용 (에디터에서 직접 실행) ── */
function previewLottery() {
  const fakeEvent = { parameter: { mode: 'lottery' } };
  const out = JSON.parse(doGet(fakeEvent).getContent());
  Logger.log('총 후보: ' + out.total);
  out.candidates.slice(0, 10).forEach(function (c) { Logger.log(c.display); });
}
