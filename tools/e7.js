'use strict';
/* tools/e7.js — 시안E 7차 (2026-12-11 이다결 님 지시 '예상 완성본 2차를 실제 사이트에', 설정 look.lightUnified — look.heroReelPick 이 켜져 있을 때만)
   tools/build.js 가 한국어 쪽을 다 만든 뒤, 파일로 쓰기 전에 부른다:  E7.apply(쪽 묶음, { PHOTOS, fail })
   하는 일
     ① <html> 에 nx 를 붙이고 css/e7.css 를 부른다(모양은 모두 css/e7.css — html.nx 일 때만 듣는다)
     ② 바닥글을 밝고 낮은 틀로 다시 놓는다(같은 글 · 같은 링크. 문의 한 줄 → 메뉴 → 회사 정보)
     ③ 메인 홈: 첫 화면(사진 무대 · 주요 발주처 줄)은 그대로 두고, 그 아래를 '사업분야'(다섯 줄 + 큰 사진)와 '로봇이 먼저'(사진 한 쌍) 두 구역으로
     ④ 사업분야 여섯 쪽 머리에 위치 표시(홈 › 사업분야 › 분야 이름)
   새 사실 · 숫자 · 설명 글은 없다. 글 · 링크 · 사진 설명은 이미 만들어진 쪽과 PHOTOS 에서 읽어 와 다시 놓는다.
   이름을 이어 새로 짜는 글은 둘뿐이다: 링크 '<쪽 이름> 보기'(무인 솔루션 보기) · 위치 표시(홈 › 사업분야 › 분야 이름).
   읽을 자리를 찾지 못하면 멈춘다(아무 파일도 쓰지 않는다) — 그때는 이 파일의 찾는 무늬를 함께 고친다. */

const ARW = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6.5l5.5 5.5L13 17.5"></path></svg>';
const SEP = '<span aria-hidden="true">›</span>';
/* 메인 홈 사업분야: 분야 쪽 → 오른쪽 큰 사진(사진 번호만 고른다. 파일 · 설명 글은 PHOTOS 에서 읽는다) */
const BIZ_PHOTO = {
  'service-equipment-cleaning.html': 'W07',
  'service-catalyst-media.html': 'P03',
  'service-chemical-cleaning.html': 'K04',
  'service-dredging-sludge.html': 'K03',
  'service-inspection-repair.html': 'R42'
};
/* 메인 홈 '로봇이 먼저': 설비 안 · 로봇 = P03, 설비 밖 · 사람 = P16 (이름표와 한 줄은 무인 솔루션 쪽 머리의 사진 한 쌍에서 읽는다) */
const PAIR_PHOTO = { in: 'P03', out: 'P16' };

function apply(pageHtml, opt) {
  const PH = (opt && opt.PHOTOS) || {};
  const fail = (opt && opt.fail) || ((m) => { throw new Error(m); });
  const src = Object.assign({}, pageHtml);                     // 읽어 올 원래 쪽(고치기 전)
  const stop = (what) => fail(`시안E 7차(look.lightUnified): ${what}을(를) 찾지 못했습니다. 쪽의 틀이 바뀌었다면 tools/e7.js 의 찾는 무늬를 함께 고칩니다.`);
  const pick = (html, re, what) => { const m = (html || '').match(re); if (!m) stop(what); return m; };
  const photo = (id) => { if (!PH[id] || !PH[id].sizes || !PH[id].alt) stop(`사진 ${id}`); return PH[id]; };
  const big = (id) => `assets/photos/${id}-${Math.max.apply(null, photo(id).sizes)}.jpg`;
  const footOf = (h) => { const a = h.indexOf('<footer'), b = h.indexOf('</footer>'); return a >= 0 && b > a ? h.slice(a, b + 9) : ''; };
  const hasEthics = Object.prototype.hasOwnProperty.call(src, 'ethics.html');

  /* 바닥글 문의 줄의 글은 문의 줄이 있는 쪽(메인 홈)의 예전 바닥글에서 읽는다 */
  const askFoot = footOf(src['index.html'] || '');
  const ASK = (() => {
    const l = pick(askFoot, /<span class="ftrB-ask__label">([^<]+)<small class="ftrB-ask__sub">([^<]+)<\/small>/, '바닥글 문의 줄의 글');
    const b = pick(askFoot, /<div class="ftrB-ask__act">\s*<a class="[^"]*" href="([^"]+)">([^<]+?)\s*<svg/, '바닥글 문의 버튼');
    return { label: l[1].trim(), sub: l[2].trim(), href: b[1], btn: b[2].trim() };
  })();

  function footer(old, file, h) {
    const brand = pick(old, /<a class="ftr2__brand" href="([^"]+)" aria-label="([^"]+)">([\s\S]*?)<\/a>/, '바닥글 로고');
    const docs = pick(old, /<div class="ftr2__docs">([\s\S]*?)<\/div>/, '바닥글 자료 받기')[1].trim();
    const map = pick(old, /<nav class="ftr2__map" aria-label="([^"]+)">([\s\S]*?)<\/nav>/, '바닥글 사이트맵');
    const addr = pick(old, /<address[^>]*>([\s\S]*?)<\/address>/, '바닥글 회사 정보')[1];
    const spans = addr.match(/<span>(?:(?!<\/span>)[\s\S])*<\/span>/g) || [];
    if (spans.length < 5) stop('바닥글 회사 정보 줄');
    const tel = pick(addr, /TEL <a href="(tel:\d+)">([\d-]+)<\/a>/, '바닥글 전화');
    const mail = pick(addr, /E-mail <a href="(mailto:[^"]+)">([^<]+)<\/a>/, '바닥글 이메일');
    const hours = pick(old, /<div class="ftr2__cs">[\s\S]*?<span>([^<]+)<\/span>/, '바닥글 문의 가능 시간')[1];
    const pol = pick(old, /<ul class="ftr2__pol">([\s\S]*?)<\/ul>/, '바닥글 방침 링크')[1].trim();
    const copy = pick(old, /<p class="ftr2__copy">([\s\S]*?)<\/p>/, '바닥글 저작권 줄')[1].trim();
    const top = pick(old, /<button class="totop"([^>]*)>([\s\S]*?)<\/button>/, '맨 위로 버튼');
    /* 사이트맵: 예전 그대로 + '회사 소개' 칸 끝에 경영 윤리(쪽이 있을 때만. 글은 맨 위 메뉴에서 읽는다) */
    let cols = map[2].trim().split(/\n\s*/).join('\n    ');
    if (hasEthics) {
      const eth = pick(h, /<a[^>]*href="ethics\.html"[^>]*>([^<]+)</, "맨 위 메뉴의 '경영 윤리'")[1].trim();
      const at = cols.lastIndexOf('</a></li></ul></div>', cols.indexOf('<h3><a href="contact.html">'));
      if (at < 0) stop("바닥글 사이트맵의 '회사 소개' 칸");
      cols = cols.slice(0, at) + `</a></li><li><a href="ethics.html">${eth}</a></li></ul></div>` + cols.slice(at + '</a></li></ul></div>'.length);
    }
    /* 문의 줄: 본문 끝에 제 문의 띠가 있는 쪽(예전 바닥글에 문의 줄이 없던 쪽)과 현장 문의 쪽에는 그리지 않는다 */
    const noAsk = !/class="ftrB-ask"/.test(old) || file === 'contact.html';
    /* 회사 정보 줄: 전화 · 이메일 · 문의 가능 시간은 문의 줄에 있으므로 여기서는 뺀다.
       문의 줄이 없는 쪽은 예전 바닥글에 있던 그대로 둔다(TEL 다음에 문의 가능 시간) — 어느 쪽 바닥글에서도 연락처가 빠지지 않게 */
    const info = noAsk
      ? spans.reduce((a, x) => a.concat(/^<span>TEL /.test(x) ? [x, `<span>${hours}</span>`] : [x]), [])
      : spans.filter((x) => !/^<span>(TEL|E-mail) /.test(x));
    const sub = ASK.sub.replace(/ (상담 시 안내해 드립니다\.)$/, ' <span class="nx-nb">$1</span>');
    const ask = noAsk ? '' : `
  <section class="nf-ask" aria-labelledby="nf-ask-h">
   <div class="nf-ask__l"><p class="h24-k" id="nf-ask-h">${ASK.label}</p><p class="nf-ask__t">${sub}</p></div>
   <div class="nf-ask__r">
    <a class="nf-ask__tel" href="${tel[1]}">${tel[2]}</a>
    <p class="nf-ask__hr">${hours}</p>
    <p class="nf-ask__act"><a class="nf-btn" href="${ASK.href}">${ASK.btn} ${ARW}</a><a class="nf-ask__mail" href="${mail[1]}">${mail[2]}</a></p>
   </div>
  </section>`;
    return `<footer class="nf${noAsk ? ' nf--noask' : ''}">
 <div class="wrap">${ask}
  <div class="nf-main">
   <div class="nf-brand">
    <a class="nf-logo" href="${brand[1]}" aria-label="${brand[2]}">${brand[3]}</a>
    <p class="nf-docs">${docs}</p>
   </div>
   <nav class="nf-map" aria-label="${map[1]}">
    ${cols}
   </nav>
  </div>
  <div class="nf-info">
   <address>${info.join('')}</address>
   <ul class="nf-pol">${pol}</ul>
   <p class="nf-copy">${copy}</p>
   <button class="totop nf-top"${top[1]}>${top[2]}</button>
  </div>
 </div>
</footer>`;
  }

  /* 메인 홈 ① 사업분야: 예전 카드 다섯 장의 이름 · 설비 · 실적 한 줄 · 링크를 읽어 다섯 줄 + 큰 사진으로 */
  function secBiz(h) {
    const a = h.indexOf('<section class="sv5"'); if (a < 0) stop('메인 홈 사업분야 구역(sv5)');
    const sec = h.slice(a, h.indexOf('</section>', a));
    const head = pick(sec, /<p class="h24-k">([^<]+)<\/p>\s*<h2[^>]*>([^<]+)<\/h2>/, '사업분야 구역의 이름표와 제목');
    const more = pick(sec, /<a class="h24-more" href="([^"]+)">([^<]+?)\s*<svg/, "'사업분야 전체' 링크");
    const items = [...sec.matchAll(/<li><a href="([^"]+)">[\s\S]*?<b>([^<]+)<\/b><small>([^<]+)<\/small><i class="sv5__rec">([^<]+)<\/i>[\s\S]*?<\/a><\/li>/g)]
      .map((m) => ({ href: m[1], name: m[2], equip: m[3], rec: m[4], ph: BIZ_PHOTO[m[1]] }));
    if (items.length !== 5 || items.some((x) => !x.ph)) stop('사업분야 다섯 줄(이름 · 설비 · 실적 한 줄)');
    const h2 = head[2].trim().replace(/ (직접 수행합니다\.)$/, ' <span class="nx-nb">$1</span>');
    const rows = items.map((x, i) => `<li><a class="nxb__row${i === 0 ? ' is-on' : ''}" href="${x.href}" data-k="${i}"><span class="nxb__n">${x.name}</span><span class="nxb__e">${x.equip}</span>` +
      `<span class="nxb__rec">${x.rec}</span><i class="nxb__a" aria-hidden="true">${ARW}</i>` +
      `<img class="nxb__th" src="${big(x.ph)}" alt="" loading="lazy" decoding="async" style="object-position:50% 50%"></a></li>`).join('');
    const imgs = items.map((x, i) => `<img src="${big(x.ph)}" alt="${photo(x.ph).alt}" data-k="${i}"${i === 0 ? ' class=is-on' : ''} loading="lazy" decoding="async" style="object-position:50% 50%">`).join('');
    return `<section class="nxb" id="what" aria-labelledby="nxb-h"><div class="wrap nxb__in">` +
      `<div class="nxb__l"><p class="h24-k">${head[1].trim()}</p><h2 id="nxb-h" class="nx-h2">${h2}</h2>` +
      `<ul class="nxb__list" id="nxb-list">${rows}</ul>` +
      `<p class="nxb__more"><a class="h24-more" href="${more[1]}">${more[2].trim()} ${ARW}</a></p></div>` +
      `<div class="nxb__r" aria-hidden="false"><div class="nxb__ph" id="nxb-ph">${imgs}</div>` +
      `<p class="nxb__cap"><span id="nxb-cap">${photo(items[0].ph).alt}</span><span class="nxb__idx" aria-hidden="true"><b id="nxb-i">01</b> / 05</span></p></div>` +
      `</div></section>`;
  }

  /* 메인 홈 ② 로봇이 먼저: 제목 · 회사의 말 한 줄 · 이름표 둘은 무인 솔루션 쪽 머리에서 읽는다 */
  function secHow() {
    const um = src['unmanned.html'] || '';
    const t = pick(um, /<h1[^>]*><small>([^<]+)<\/small>([^<]+)<br>([^<]+)<\/h1>/, '무인 솔루션 쪽의 큰 제목');
    const q = pick(um, /<p class="um-top__quote">([^<]+)<\/p>/, '무인 솔루션 쪽의 표어')[1].trim();
    const cap = (z) => { const m = pick(um, new RegExp(`<figure class="um-pair__${z}">[\\s\\S]*?<span class="um-k">([^<]+)</span><b>([^<]+)</b>`), `무인 솔루션 쪽 사진 한 쌍의 이름표(${z})`); return [m[1].trim(), m[2].trim()]; };
    const fig = (z) => { const id = PAIR_PHOTO[z], p = photo(id), c = cap(z), ws = p.sizes.slice().sort((x, y) => x - y);
      return `<figure class="um-pair__${z}"><span class="um-pair__ph"><img src="assets/photos/${id}-${ws[ws.length - 1]}.jpg" srcset="${ws.map((w) => `assets/photos/${id}-${w}.jpg ${w}w`).join(', ')}" sizes="(max-width:860px) 92vw, 600px" ` +
        `width="${p.w}" height="${p.h}" alt="${p.alt}" loading="lazy" decoding="async"></span>` +
        `<figcaption><span class="um-k">${c[0]}</span><b>${c[1]}</b></figcaption></figure>`; };
    const label = t[1].trim();
    return `<section class="nxh" id="how" aria-labelledby="nxh-h"><div class="wrap">` +
      `<div class="nxh__h"><p class="h24-k">${label}</p><h2 id="nxh-h" class="nx-h2">${t[2].trim()} <span class="nx-nb">${t[3].trim()}</span></h2>` +
      `<p class="nxh__q">${q}</p></div>` +
      `<div class="um-pair nxh__pair" data-reveal>${fig('in')}${fig('out')}</div>` +
      `<p class="nxh__more"><a class="h24-more" href="unmanned.html">${label} 보기 ${ARW}</a></p>` +
      `</div></section>`;
  }

  function home(h) {
    const biz = secBiz(h), how = secHow();
    /* 첫 화면(#hx)에서 사진 무대와 발주처 줄은 그대로 두고, 그 뒤의 다섯 단계 묶음(.wrap)만 뺀다 */
    let a = h.indexOf('class="hp-clw"'); if (a < 0) stop("메인 첫 화면의 '주요 발주처' 줄(hp-clw)");
    a = h.indexOf('<div class="wrap">', a); a = a < 0 ? -1 : h.indexOf('<div class="wrap">', a + 10);
    const b = a < 0 ? -1 : h.indexOf('</section>', a);
    if (a < 0 || b < 0 || h.slice(a, b).indexOf('class="hsh"') < 0) stop('메인 첫 화면 아래 다섯 단계 묶음');
    h = h.slice(0, a) + h.slice(b);
    /* 사업분야 카드 · 현장 사진 · 회사 한 줄 → 새 두 구역 */
    const c = h.indexOf('<section class="sv5"'), d = h.indexOf('</main>');
    if (c < 0 || d < c) stop('메인 홈 본문 끝');
    h = h.slice(0, c) + biz + '\n' + how + '\n' + h.slice(d);
    /* 다섯 단계 카드를 움직이던 스크립트는 구역을 뺐으므로 함께 뺀다. 사업분야 줄 ↔ 큰 사진은 js/home-e7.js */
    const n = (h.match(/<script src="js\/hero-flow\.js[^"]*"><\/script>\s*/g) || []).length;
    if (n !== 1) stop('js/hero-flow.js 를 부르는 줄');
    h = h.replace(/<script src="js\/hero-flow\.js[^"]*"><\/script>\s*/, '');
    return h.replace('</body>', '<script src="js/home-e7.js" defer></script>\n</body>');
  }

  /* 사업분야 여섯 쪽: 다른 쪽과 같은 자리에 위치 표시 */
  function crumb(h, file) {
    const homeName = pick(src['cases.html'] || src['contact.html'] || '', /<a href="index\.html">([^<]+)<\/a><span aria-hidden="true">›<\/span>/, "위치 표시의 '홈'")[1];
    if (file === 'services.html') {
      const k = pick(h, /<h1 class="s6l-top__k">([^<]+)<\/h1>/, '사업분야 쪽 머리의 이름표');
      return h.replace(k[0], `<nav class="s6-crumb nx-crumb" aria-label="현재 위치"><a href="index.html">${homeName}</a>${SEP}<span aria-current="page">${k[1].trim()}</span></nav>` + k[0]);
    }
    if (BIZ_PHOTO[file]) {
      const k = pick(h, /<p class="s6l-top__k"><a href="([^"]+)">([^<]+)<\/a>/, '분야 상세 쪽 머리의 이름표');
      const name = pick(h, /<section class="s6l-top"[\s\S]*?<h1[^>]*>([^<]+)<\/h1>/, '분야 상세 쪽의 큰 제목')[1].trim();
      const at = h.indexOf('<p class="s6l-top__k">');
      return h.slice(0, at) + `<nav class="s6-crumb nx-crumb" aria-label="현재 위치"><a href="index.html">${homeName}</a>${SEP}<a href="${k[1]}">${k[2].trim()}</a>${SEP}<span aria-current="page">${name}</span></nav>` + h.slice(at);
    }
    return h;
  }

  function one(file, h) {
    if (!/<footer\b/.test(h) || !/<main\b/.test(h)) return h;   // 다른 쪽으로 넘기기만 하는 쪽(process · technology)은 그대로
    h = /<html[^>]*\sclass="/.test(h) ? h.replace(/<html([^>]*)class="([^"]*)"/, '<html$1class="$2 nx"') : h.replace(/<html\b/, '<html class="nx"');
    if (h.indexOf('</head>') < 0) stop('</head>');
    h = h.replace('</head>', '<link rel="stylesheet" href="css/e7.css">\n</head>');
    const a = h.indexOf('<footer'), b = h.indexOf('</footer>') + '</footer>'.length;
    h = h.slice(0, a) + footer(h.slice(a, b), file, h) + h.slice(b);
    if (file === 'index.html') h = home(h);
    return crumb(h, file);
  }

  Object.keys(pageHtml).forEach((file) => { pageHtml[file] = one(file, src[file]); });
  return pageHtml;
}

module.exports = { apply };
