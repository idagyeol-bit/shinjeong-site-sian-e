/* 시안E 7차 검사 — node tools/check-e7.js
   7차(look.lightUnified)가 지시서대로 들어갔는지 확인한다. 파일을 고치지 않는다. 어긋난 것이 있으면 '✗' 줄과 함께 끝 코드 1 로 끝난다.
   ⓪ 생성기 세 파일의 고친 곳 일곱 군데
   ① 새 파일 셋(tools/e7.js · css/e7.css · js/home-e7.js)이 지시서의 것과 글자 하나까지 같은가 (줄 끝 CR 은 빼고 견준다)
   ② 다시 만든 한국어 16쪽 · 시험 페이지 15쪽이 지시서를 만들 때의 결과와 같은가 (css · js 주소 뒤의 ?v= 와 저작권 연도는 빼고 견준다)
   ③ 눈으로 확인할 표시들(쪽마다 nx · css/e7.css · 새 바닥글, 메인 홈 두 구역, 위치 표시, 틀린 곳 둘, 영문 3쪽은 그대로)
   ②는 7차를 넣은 직후의 모습을 본다. 그 뒤에 쪽의 글이나 틀을 바꾸면 ②가 '다름'으로 나오는 것이 맞다(⓪ · ③ 은 계속 쓸 수 있다). */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const has = (f) => fs.existsSync(path.join(ROOT, f));
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r/g, '');
const sha = (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
const norm = (s) => s.replace(/\?v=[0-9a-f]{8}/g, '').replace(/(<span data-year>)\d{4}(<\/span>)/g, '$1YYYY$2');
const count = (h, s) => h.split(s).length - 1;
let bad = 0;
const ok = (cond, msg, note) => { console.log((cond ? '✓ ' : '✗ ') + msg + (!cond && note ? ' — ' + note : '')); if (!cond) bad++; };

const EDITS = [
  {
    "n": "①",
    "file": "tools/build.js",
    "what": "틀 파일 부르기",
    "has": "const BASE_CFG = require('./site.config.js');\nconst E7 = require('./e7.js');   // 시안E 7차: 밝은 바탕 · 메인 홈 두 구역 · 쪽 머리 한 가지 틀 (look.lightUnified)",
    "gone": ""
  },
  {
    "n": "②",
    "file": "tools/build.js",
    "what": "특허 번호",
    "has": "    ['PT01', '정합식 맨홀', '10-1716394', '2017.03.08'],",
    "gone": "    ['PT01', '정합식 맨홀', '10-1736394', '2017.03.08'],"
  },
  {
    "n": "③",
    "file": "tools/build.js",
    "what": "수행 이력 쪽에 새는 제작 메모",
    "has": "}) + header('cases', null, 'projects.html') /* 50차: 수행 이력은 적용 사례 아래 쪽 — 메뉴의 '적용 사례'에 밑줄 */ + `",
    "gone": "}) + header('cases', null, 'projects.html') + `   /* 50차: 수행 이력은 적용 사례 아래 쪽 — 메뉴의 '적용 사례'에 밑줄 */"
  },
  {
    "n": "④",
    "file": "tools/build.js",
    "what": "기본판에 7차 얹기",
    "has": "pageList().forEach((file) => { pageHtml[file] = dotFix(custVoice(pages[file]())); });\n/* 시안E 7차 (2026-12-11 이다결 님 지시, 설정 look.lightUnified — look.heroReelPick 이 켜져 있을 때만): 다 만든 쪽을 tools/e7.js 가 다시 놓는다 */\nconst e7On = () => heroReelPickOn() && !!CFG.look.lightUnified;\nif (e7On()) E7.apply(pageHtml, { PHOTOS, fail: configError });",
    "gone": ""
  },
  {
    "n": "⑤",
    "file": "tools/build.js",
    "what": "시험 페이지(test/)에도 얹기",
    "has": "  pageList().filter((f) => f !== '404.html').forEach((f) => { html[f] = pages[f](); });\n  if (e7On()) E7.apply(html, { PHOTOS, fail: configError });   // 시안E 7차: 주소에 ../ 를 붙이기 전에\n  Object.keys(html).forEach((f) => { html[f] = relocate(html[f]); });",
    "gone": "  pageList().filter((f) => f !== '404.html').forEach((f) => { html[f] = relocate(pages[f]()); });"
  },
  {
    "n": "⑥",
    "file": "tools/site.config.js",
    "what": "스위치",
    "has": "    heroReelPick: true,\n    /* 시안E 7차 (2026-12-11 이다결 님 지시 '예상 완성본 2차를 실제 사이트에'): 밝은 바탕 하나 · 메인 홈 첫 화면 아래를 사업분야 + 로봇이 먼저 두 구역으로 ·\n       하위 쪽 머리 · 제목 · 색 · 모서리 · 버튼을 한 가지 틀로. heroReelPick 이 true 일 때만 듣는다. 틀 tools/e7.js, 모양 css/e7.css, 움직임 js/home-e7.js. false 면 6차 모습 */\n    lightUnified: true,",
    "gone": ""
  },
  {
    "n": "⑦",
    "file": "tools/variants/test.js",
    "what": "시험 페이지 스위치",
    "has": "heroReelD: true, heroReelPick: true, lightUnified: true }",
    "gone": "heroReelD: true, heroReelPick: true }"
  }
];
const FILES = {
  "tools/e7.js": "d8fb7f56d163165cf5d4985b5e0dc5d88ed9a1c5c60bbc8a49e40f22898906ce",
  "css/e7.css": "3446c55b824f1a6cd5787c55e8906ef7dc4cb587b4a67436dd21e1ee1a7f1031",
  "js/home-e7.js": "d4c5ca2a98582ff953cf4d389f56b66d6f5f935529391b78c72068d1741daa96"
};
const PAGES = {
  "index.html": "1dedd221f4217d630c0ed5c5a433961a6526a34b2f869eda5b8aa2379f222cad",
  "services.html": "05c3c0b72297357b2187245bd9303de563895e7220ff48aa89139fb0a6513536",
  "service-equipment-cleaning.html": "b59723999f73adf83d811d581a9adb2483363d9e9f18a3ba7510f52371997cd1",
  "service-catalyst-media.html": "7e114b552a5bf6d6e625430b0608197561cd0de842dec1f2dfbac645f3f11fc3",
  "service-chemical-cleaning.html": "a09db1e3a8434a5f6fa93e28e26db82fad2b42f8a751bc514cdb149d403b25a8",
  "service-dredging-sludge.html": "a01e87757bc98728e77539119948d37436521317a970f92a7e5b427b21612151",
  "service-inspection-repair.html": "ebd637bdd6b1f0f2d23a537d95cb3ee8931e41c67008dac92cd42a23619ea0c6",
  "unmanned.html": "a830002375db8672105e0aa9583644724791c93e2ae8f72a8a7874268684752a",
  "cases.html": "5f9f90d9f879e864fdbf517e4c8fe6d5bbd55738c2aa78bd530efaaf86b0aa5d",
  "projects.html": "f850a6e3fd2720819e2f254a07e1e120570178b7ea8a4e1aab48bb4cefaa06d9",
  "company.html": "a8e8b76ea9e22ef164f42941dcd4d3acfa458261d3d098e20d6f84bbea5768ec",
  "ethics.html": "26a52b6acf286ea1626a806f81027aab972c6a37367d492935b6cef277c1aae5",
  "news.html": "813cda406a93ff6505397a5ac41241b924d4d01962936f7c75441bdee6fa7f24",
  "contact.html": "bf59a5cd2bbc2ed10ebf7a81664e35e630db815d367b1fa48e15c6059d25d497",
  "privacy.html": "f0a1f6eec23f963c2f595603d5ec7d61767bcf39d893485ca5102a22a3d7eaf1",
  "404.html": "0def39317e5f1d92d3936dd7186a4f2e836c3613e93654cb8bb594d7d12563d4"
};
const TEST = {
  "test/index.html": "4c4328a7b53e29df194c491c28e07a99db9e52d565d9975eb3d7cb38545e05c7",
  "test/services.html": "671de8a6520777ba37c5fa1972390f51a0488fc1f6a36c2b0c2f33cfdb0da2cb",
  "test/service-equipment-cleaning.html": "52b47a977d69b1bb4988cc725ca21427c7dc20b7896b3b54675c387adbd7b5a3",
  "test/service-catalyst-media.html": "52fde87b25572c3187c8117428d1420f380286b4a3e7bd737e91e69fd5583888",
  "test/service-chemical-cleaning.html": "6bf19b629e954e4dc2620f160c67f7b18396f05122e287705dfa68b941e78499",
  "test/service-dredging-sludge.html": "64a993226f26fe5d157cde6bd314856b977743726a18386a0817ab80e21fafb0",
  "test/service-inspection-repair.html": "dd3694386fb38626887d4cc96ec6384dec5991ca0ae9e93cb8a74aa4313d54d5",
  "test/unmanned.html": "8d2efb269d27864db32670071741492a3114e0c42ad920a2241ca20005c80f5b",
  "test/cases.html": "0049c5e50274df6d73b894805394ea65090e72f310a4cdd0d44dc4eb252ecedf",
  "test/projects.html": "c69bdfb307966be17308652e8455d787c5f25ef31f1871b0bedb9040290f2240",
  "test/company.html": "da638845526ec4465746ad3936781fc5eab672ea063184722a0d5af30b46b3f7",
  "test/ethics.html": "41bbe545129077dbf7bd66e5ef33084fbaa489c1090d9b433b341ef5ebba0bcb",
  "test/news.html": "61103c4691e76617b310b75a1d814dbd54e806de234787f083320666dc477bd1",
  "test/contact.html": "61eb8154551c5961bc8cfe69557745914526499e000c84f6036ee7a9166def27",
  "test/privacy.html": "14458e41d5f2ea189926d2110871700be9e0c1f72bc9ea5f5c176f5462c37155"
};

console.log('⓪ 고친 곳 일곱 군데');
EDITS.forEach((e) => {
  const t = has(e.file) ? read(e.file) : '';
  const n = count(t, e.has), g = e.gone ? count(t, e.gone) : 0;
  ok(n === 1 && g === 0, `${e.n} ${e.file} — ${e.what}`, n !== 1 ? `고친 글이 ${n}번 나옵니다(한 번이어야 합니다)` : '고치기 전의 글이 남아 있습니다');
});

console.log('① 새 파일 셋');
Object.keys(FILES).forEach((f) => ok(has(f) && sha(read(f)) === FILES[f], f, '지시서의 파일과 다릅니다. 손으로 고치지 말고 지시서에서 다시 꺼냅니다'));

console.log('② 다시 만든 쪽 (주소 뒤 ?v= 와 연도는 빼고 견줌)');
const diffOf = (map) => Object.keys(map).filter((f) => !(has(f) && sha(norm(read(f))) === map[f]));
const d1 = diffOf(PAGES), d2 = diffOf(TEST);
ok(!d1.length, `한국어 쪽 ${Object.keys(PAGES).length - d1.length}/${Object.keys(PAGES).length} 같음`, '다른 쪽: ' + d1.join(', '));
ok(!d2.length, `시험 페이지 ${Object.keys(TEST).length - d2.length}/${Object.keys(TEST).length} 같음`, '다른 쪽: ' + d2.join(', '));

console.log('③ 표시');
const page = (f) => (has(f) ? read(f) : '');
const noMark = Object.keys(PAGES).filter((f) => { const h = page(f); return !(/<html[^>]*class="[^"]*\bnx\b/.test(h) && count(h, 'href="css/e7.css') === 1 && count(h, '<footer class="nf') === 1 && count(h, 'class="ftr ftr2"') === 0); });
ok(!noMark.length, '한국어 16쪽: nx · css/e7.css · 새 바닥글', '빠진 쪽: ' + noMark.join(', '));
const ix = page('index.html');
ok(count(ix, '<section class="nxb"') === 1 && count(ix, '<section class="nxh"') === 1, "메인 홈: '사업분야' · '로봇이 먼저' 두 구역");
ok(count(ix, 'class="hsh"') === 0 && count(ix, '<section class="sv5"') === 0 && count(ix, '<section class="rf"') === 0 && count(ix, 'js/hero-flow.js') === 0 && count(ix, 'js/home-e7.js') === 1,
  '메인 홈: 다섯 단계 묶음 · 예전 카드 · 현장 사진 구역 · hero-flow.js 없음, home-e7.js 있음');
ok(count(ix, 'class="hp-clw"') === 1 && count(ix, '<ul class="meta">') === 1 && /href="assets\/docs\/[^"]*company-profile[^"]*\.pdf"/.test(ix), '메인 홈: 첫 화면 · 주요 발주처 줄 · 영문판이 읽는 값은 그대로');
const noCrumb = ['services.html', 'service-equipment-cleaning.html', 'service-catalyst-media.html', 'service-chemical-cleaning.html', 'service-dredging-sludge.html', 'service-inspection-repair.html']
  .filter((f) => count(page(f), 'class="s6-crumb nx-crumb"') !== 1);
ok(!noCrumb.length, '사업분야 여섯 쪽: 위치 표시', '없는 쪽: ' + noCrumb.join(', '));
ok(count(page('projects.html'), '/* 50차') === 0, '수행 이력: 새어 나온 제작 메모 없음');
const co = page('company.html');
ok(count(co, '10-1716394') === 2 && count(co, '10-1736394') === 0, "회사 소개: 특허 '정합식 맨홀' 번호 10-1716394");
const touched = ['en/index.html', 'en/technology.html', 'en/contact.html', 'process.html', 'technology.html'].filter((f) => /e7\.css|<html[^>]*class="[^"]*\bnx\b/.test(page(f)));
ok(!touched.length, '영문 3쪽 · 넘기기만 하는 2쪽은 그대로', '바뀐 쪽: ' + touched.join(', '));

console.log(bad ? `\n✗ 어긋남 ${bad}` : '\n모두 맞음');
process.exit(bad ? 1 : 0);
