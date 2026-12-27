// ─────────────────────────────────────────────
//  여기만 고치면 초대장 내용이 바뀝니다.
//  date 를 비워 두면(null) "곧 알려 드릴게요"로 나옵니다.
// ─────────────────────────────────────────────
window.INVITE = {
  baby: '지유',
  dad: '승욱',
  mom: '수양',
  birth: '2026-02-23',
  firstBirthday: '2027-02-23',

  // 참석 확인 (구글 시트). url 이 비어 있으면 화면에 나오지 않습니다.
  rsvp: {
    url: 'https://script.google.com/macros/s/AKfycbyLNd_09A-fhbVo0DriWYtronvMcRWGbboizoDRtuvMtQkGgrsUZSC0WOScBkJMTQ9n/exec',           // Apps Script 웹 앱 주소 (https://script.google.com/macros/s/…/exec)
    until: null        // 마감일. 예: '2027-01-31' (이날까지 받음)
  },

  event: {
    date: '2027-02-08',  // 예: '2027-02-20'
    time: '12:00',     // 예: '12:00'  (24시간제)
    hours: 2,          // 달력에 넣을 길이(시간)
    place: '파크 하얏트 부산',   // 지도 버튼이 이 이름으로 검색합니다
    hall: '33층 드로잉룸 1',          // 층, 홀 이름
    address: '부산 해운대구 마린시티1로 51',       // 예: '서울 중구 …'
    holidays: ['2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09'],  // 달력에 빨간 글씨 (설 연휴)
    note: ''           // 예: '주차 2시간 무료'
  }
};
