// 새 개인정보처리방침·이용약관(2026-11-14 판)이 시행되는 순간.
//
// 한국 시각 0시를 시간대 오프셋까지 적어 한 순간으로 고정한다. 그래서 보는 사람의 기기가 어느 시간대에
// 있든 같은 순간에 바뀐다. new Date("2026-11-14") 는 UTC 자정(한국 오전 9시)이라 쓰지 않는다.
// 정적 쪽 /terms/ 의 공고 상자도 같은 값으로 숨는다(public/terms/index.html 맨 아래 스크립트).
export const POLICY_2026_11_14_EFFECTIVE_AT = Date.parse("2026-11-14T00:00:00+09:00");

// 개인정보처리방침 2026-11-22 개정(Cheers 댓글 항목)이 시행되는 순간. 공고 2026-11-14.
// 그 전까지 #/privacy 는 공고 상자 → 새 판 → 지금 판(2026-11-14) 순으로 보이고, 이 순간부터 새 판만 보인다.
export const POLICY_2026_11_22_EFFECTIVE_AT = Date.parse("2026-11-22T00:00:00+09:00");

// 개인정보처리방침 2026-12-17 개정(칵테일 선물·앱 확인·초대장 링크 항목)이 시행되는 순간. 공고 2026-12-09.
// 그 전까지 #/privacy 는 공고 상자 → 새 판 → 지금 판(2026-11-22) 순으로 보이고, 이 순간부터 새 판만 보인다.
export const POLICY_2026_12_17_EFFECTIVE_AT = Date.parse("2026-12-17T00:00:00+09:00");

// 개인정보처리방침 2026-12-29 개정(칵테일 주문 항목)이 시행되는 순간. 공고 2026-12-21.
// 그 전까지 #/privacy 는 공고 상자 둘(12-29 · 1-17) → 12-29 판 → 1-17 판 → 지금 판(2026-12-17) 순으로 보인다.
// 날짜를 옮기면 docs/policy-cocktail-order-202612/make_drafts.py 의 EFFECTIVE 도 같이(파일 이름까지 바뀐다).
// 🚨 칵테일 주문 스위치(서버 config/client.orders)는 이 순간 뒤에만 켠다.
export const POLICY_2026_12_29_EFFECTIVE_AT = Date.parse("2026-12-29T00:00:00+09:00");

// 개인정보처리방침·이용약관 2027-01-08 개정(주문서 링크 항목)이 시행되는 순간. 공고 2026-12-31.
// 그 전까지 #/privacy 는 공고 상자 둘(1-8 · 1-17) → 1-8 판 → 1-17 판 → 지금 판(2026-12-29) 순으로 보인다.
// 날짜를 옮기면 docs/policy-order-link-202612/make_drafts.py 의 EFFECTIVE 와 tools/policy-web/build_terms_revision_20270108.py 도 같이
// (파일 이름까지 바뀐다). 정적 쪽 /terms/ 의 공고 상자도 같은 순간에 숨는다(public/terms/index.html 맨 아래 스크립트).
export const POLICY_2027_01_08_EFFECTIVE_AT = Date.parse("2027-01-08T00:00:00+09:00");

// 개인정보처리방침 2027-01-17 개정(메타 광고 성과 측정 항목)이 시행되는 순간. 공고 2026-12-17 0시(한국 시각).
// 2027-01-08 부터 이 순간까지 #/privacy 는 공고 상자 → 새 판 → 지금 판(2027-01-08) 순으로 보이고, 이 순간부터 새 판만 보인다.
// 🚨 안드 2.5.0 의 메타 날짜 문(MetaAttribution.START_AT_EPOCH_MS = 1_800_111_600_000 = 2027-01-17 0시 한국)과 같은 순간이다.
//    한쪽만 옮기지 말 것(방침 시행 전에 메타 신호가 나가거나, 시행 뒤에도 공고 상자가 남는다).
export const POLICY_2027_01_17_EFFECTIVE_AT = Date.parse("2027-01-17T00:00:00+09:00");

export function isInEffect(effectiveAt, now = Date.now()) {
  return now >= effectiveAt;
}
