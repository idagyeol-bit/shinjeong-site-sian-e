/* 신정개발 홈페이지 — 시안E 2차: 메인 첫 화면 사진 네 장면 (설정 look.heroPhoto, 모양은 css/site.css 맨 아래 '시안E 2차')
   - 새 사진은 늘 오른쪽에서 들어오고 앞 사진은 왼쪽으로 나간다(1초). 글자는 0.5초 뒤 위에서 아래로(css).
   - 5초마다 다음 장면. 단추를 누르면 그 장면으로 가고 5초를 다시 센다. 탭이 숨었거나 무대가 화면 밖이면 넘어가지 않는다.
   - 사진을 다 받은 장면으로만 넘어간다. 넘어가는 도중에 누르면 그 움직임이 끝난 뒤 이어서 간다(빈 바탕이 보이지 않게).
   - 움직임 줄이기 설정이면 바로 바뀌고 저절로 넘어가지 않는다. */
(function () {
  'use strict';
  var st = document.getElementById('hp');
  if (!st) return;
  var $$ = function (q) { return Array.prototype.slice.call(st.querySelectorAll(q)); };
  var s = $$('.hp-sl'), b = $$('.hp-b'), n = s.length;
  var rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var i = 0, want = 0, moving = false, seen = true, tm = 0;

  /* 사진 받기 — 다 받아 그릴 준비까지 되면 끝. 못 받아도 멈추지 않는다 */
  var got = [];
  function load(k) {
    if (got[k]) return got[k];
    var im = s[k].querySelector('img');
    if (im.dataset.srcset) { im.srcset = im.dataset.srcset; im.removeAttribute('data-srcset'); }
    if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); }
    got[k] = (im.decode ? im.decode() : Promise.resolve()).catch(function () {});
    return got[k];
  }

  function mark(k) { b.forEach(function (e, j) { e.classList.toggle('on', j === k); e.setAttribute('aria-pressed', j === k ? 'true' : 'false'); }); }

  function slide(k) {
    var p = s[i], x = s[k];
    s.forEach(function (e) { if (e !== p) { e.classList.add('nt'); e.classList.remove('on', 'out'); } });   // 새 사진은 늘 오른쪽 밖에서 기다린다
    void x.offsetWidth;
    x.classList.remove('nt'); p.classList.remove('nt');
    p.classList.remove('on'); p.classList.add('out'); x.classList.add('on');   // 앞 사진은 왼쪽으로, 새 사진은 오른쪽에서
    i = k; moving = true;
    /* 새 사진이 다 들어온 뒤에만 앞 사진을 치운다(느린 기기에서 빈 바탕이 보이지 않게). 끝났다는 알림이 안 오면 3초 뒤에 치운다 */
    var fin = 0, end = function (e) {
      if (e && (e.target !== x || e.propertyName !== 'transform')) return;
      clearTimeout(fin); x.removeEventListener('transitionend', end);
      p.classList.add('nt'); p.classList.remove('out'); moving = false;
      if (want !== i) go(want);
    };
    x.addEventListener('transitionend', end);
    fin = setTimeout(end, rm.matches ? 0 : 3000);
  }

  function go(k) {
    want = k; mark(k); arm();
    if (moving || k === i) return;
    load(k).then(function () { if (want === k && !moving && k !== i) { slide(k); arm(); } });
  }

  function arm() {
    clearTimeout(tm);
    if (rm.matches || document.hidden || !seen) return;
    tm = setTimeout(function () { if (want === i) go((i + 1) % n); else arm(); }, 5000);   // 누른 장면의 사진을 아직 받는 중이면 기다린다
  }

  b.forEach(function (e, k) { e.addEventListener('click', function () { go(k); }); });
  document.addEventListener('visibilitychange', arm);
  if (rm.addEventListener) rm.addEventListener('change', arm);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; arm(); }).observe(st);

  function rest() { for (var k = 1; k < n; k++) load(k); }
  if (document.readyState === 'complete') rest(); else window.addEventListener('load', rest);
  arm();
})();
