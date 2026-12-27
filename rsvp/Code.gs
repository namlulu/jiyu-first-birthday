/**
 * 지유 돌잔치 참석 확인 → 이 구글 시트에 저장
 * 이 파일에만 접근합니다. 명단을 읽어 주는 기능은 일부러 넣지 않았습니다.
 * @OnlyCurrentDoc
 */
const TAB = '참석';
const HEAD = ['처음 보낸 시각', '이름', '참석', '어른', '아이', '고친 시각', '기기번호(지우지 마세요)'];
const MAX_ROWS = 500;

// 처음 한 번만 실행: 시트를 준비하고 권한을 승인합니다.
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Asia/Seoul');
  const sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB, 0);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
  sh.setFrozenRows(1);
  sh.getRange('A2:A').setNumberFormat('m/d hh:mm');
  sh.getRange('F2:F').setNumberFormat('m/d hh:mm');
  sh.getRange('I1:J5').setValues([
    ['오시는 분 합계', '=J2+J3'],
    ['어른', '=SUMIF(C2:C,"참석",D2:D)'],
    ['아이', '=SUMIF(C2:C,"참석",E2:E)'],
    ['참석 답변', '=COUNTIF(C2:C,"참석")'],
    ['불참 답변', '=COUNTIF(C2:C,"불참")']
  ]);
  sh.getRange('I1:J1').setFontWeight('bold');
}

function doGet() {
  return json_({ ok: true });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad' }); }
  if (!d || typeof d !== 'object') return json_({ ok: false, error: 'bad' });
  if (d.site) return json_({ ok: true });                       // 자동 입력 봇

  const id = String(d.id || '');
  let name = String(d.name || '').replace(/\s+/g, ' ').trim().slice(0, 20);
  if (!/^[\w-]{16,40}$/.test(id) || !name || typeof d.come !== 'boolean') return json_({ ok: false, error: 'bad' });
  if (/^[=+\-@']/.test(name)) name = "'" + name;                 // 수식으로 실행되지 않게
  const adults = d.come ? num_(d.adults, 1) : 0, kids = d.come ? num_(d.kids, 0) : 0;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return json_({ ok: false, error: 'busy' });
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
    if (!sh) return json_({ ok: false, error: 'setup' });
    const names = sh.getRange(1, 2, sh.getMaxRows(), 1).getValues();
    let last = names.length;
    while (last > 1 && names[last - 1][0] === '') last--;
    const ids = sh.getRange(1, 7, last, 1).getValues().map(r => String(r[0]));
    const at = ids.indexOf(id), now = new Date(), mid = [name, d.come ? '참석' : '불참', adults, kids];
    if (at > 0) {
      sh.getRange(at + 1, 2, 1, 5).setValues([mid.concat(now)]);
    } else {
      if (last > MAX_ROWS) return json_({ ok: false, error: 'full' });
      sh.getRange(last + 1, 1, 1, 7).setValues([[now].concat(mid, '', id)]);
    }
    SpreadsheetApp.flush();
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function num_(v, min) {
  const n = Math.floor(Number(v));
  return Math.min(10, Math.max(min, isFinite(n) ? n : min));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
