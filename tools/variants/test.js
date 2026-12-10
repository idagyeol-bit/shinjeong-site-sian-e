/* 시안 설정 — 기본 설정(tools/site.config.js)과 "다른 점만" 적는다.
   - 파일 이름이 시안 주소가 된다: tools/variants/a.js → 사이트 주소 /a/
   - 적지 않은 항목은 기본 설정 그대로다. 목록([ ])은 통째로 바뀐다.
   - 숫자와 회사 정보(사실)는 여기서 바꿀 수 없다. 시안은 한국어만 만든다.
   - 바꾼 뒤에는 node tools/build.js 로 다시 만든다(기본판과 모든 시안이 함께 만들어진다). */

/* 시안D 2차 (2026-11-30 이다결 님 결정): 시험 페이지는 기본판과 같고, 첫 화면 위쪽만 '큰 숫자 + 한 줄'이다.
   (예전 시험 설정 — 초록 색 값 · 옛 구역 순서 — 은 뺐다. 기본판으로 옮기려면 tools/site.config.js 의 hero.flow.years.on 을 true 로)
   시안D 6차 (같은 날 '겹치는 것부터 빼기'): 첫 페이지 구역을 사업분야 → 실제 현장 → 회사 소개 한 줄로 줄이고(quick · unmanned14 빼기, company → companyLine),
   다섯 칸 아래 문의 띠를 '로봇 라인업 보기' 한 줄로 바꿨다(hero.flow.lean). 기본판으로 옮기려면 같은 값을 tools/site.config.js 에 적는다 */
/* 시안D 8차 (같은 날 '사업분야 여섯 쪽을 가볍고 고르게'): look.svcLean = true — 목록은 짧은 머리글 + 실적 한 줄, 상세 다섯 쪽은 한 틀.
   (2차 · 6차 값은 7차에 기본판으로 옮겨졌다. 아래에 남겨 두어도 결과는 같다) */
module.exports = {
  label: '시험 시안',
  look: { svcLean: true, svcProof: true, casesOpen: true, clients: true, oneHome: true, scrollMotion: true, newsTop: true, mobileTidy: true, ethicsPage: true, heroPhoto: true, heroReel: true, heroReelD: true, heroReelPick: true, lightUnified: true },   // 시안D 10차: svcProof · casesOpen · 11차: clients · 12차: oneHome · 13차: scrollMotion · 15차: newsTop · 16차: mobileTidy (기본판과 같음)
  hero: {
    flow: {
      years: { on: true },
      lean: true
    }
  },
  home: {
    sections: [
      { id: 'what5', bg: 'white' },
      { id: 'field', bg: 'white' },
      { id: 'companyLine', bg: 'white' }
    ]
  }
};
