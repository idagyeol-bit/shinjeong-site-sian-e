/* 신정개발 홈페이지 — 시안E 4차: 메인 첫 화면, 굴러 바뀌는 큰 글자 + 좌우 화살표 (설정 look.heroReel, 모양은 css/site.css 맨 아래 '시안E 4차')
   - 저절로 넘어가지 않는다(장면을 넘기는 타이머 없음). 좌우 구역 누르기 · 60px 넘게 밀기 · ← → 키로만 넘긴다. 끝 장면 다음은 첫 장면.
   - 다음은 새 사진이 오른쪽에서, 이전은 왼쪽에서 열린다(css). 큰 글자 네 칸은 칸 높이만큼 세로로 굴러간다.
   - 사진을 다 받은 장면으로만 넘어간다. 넘어가는 도중에 누르면 그 움직임이 끝난 뒤 이어서 간다(빈 바탕이 보이지 않게).
   - 쪽을 열면 오른쪽 화살표만 3.2초 보였다가 사라진다. 움직임 줄이기 설정이면 모두 바로 바뀐다. */
(function () {
  'use strict';
  var root = document.getElementById('hr');
  if (!root) return;
  var $$ = function (q) { return Array.prototype.slice.call(root.querySelectorAll(q)); };
  var sc = $$('.hr-sc'), tx = $$('.hr-tx'), reels = $$('.hr-reel'), nav = $$('.hr-nav');
  var idx = root.querySelector('.hr-idx'), cap = root.querySelector('.hr-cap');
  var rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var N = sc.length, i = 0, want = 0, back = false, moving = false, got = [];

  /* 사진 받기 — 다 받아 그릴 준비까지 되면 끝. 못 받아도 멈추지 않는다 */
  function load(k) {
    if (got[k]) return got[k];
    var im = sc[k].querySelector('img');
    if (im.dataset.srcset) { im.srcset = im.dataset.srcset; im.removeAttribute('data-srcset'); }
    if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); }
    got[k] = (im.decode ? im.decode() : Promise.resolve()).catch(function () {});
    return got[k];
  }

  function paint(k) {
    reels.forEach(function (r) { r.style.transform = 'translateY(calc(var(--h) * -' + k + '))'; });
    tx.forEach(function (e, j) { e.classList.toggle('on', j === k); });
    idx.textContent = ('0' + (k + 1)).slice(-2) + ' / ' + ('0' + N).slice(-2);
    cap.textContent = sc[k].querySelector('img').alt;
  }

  function turn(k) {
    var p = sc[i], n = sc[k], fin = 0;
    root.classList.toggle('back', back);
    n.classList.add('in');
    i = k; moving = true; paint(k);
    function end(e) {   // 새 사진이 다 열린 뒤에만 앞 사진을 치운다
      if (e && e.target !== n) return;
      clearTimeout(fin); n.removeEventListener('animationend', end);
      p.classList.remove('on'); n.classList.add('on'); n.classList.remove('in');
      moving = false;
      if (want !== i) ask();
    }
    if (rm.matches) { end(); return; }
    n.addEventListener('animationend', end);
    fin = setTimeout(end, 3000);   // 끝났다는 알림이 안 오면 3초 뒤에 치운다
  }

  function ask() {
    var k = want;
    if (moving || k === i) return;
    load(k).then(function () { if (want === k && !moving && k !== i) turn(k); });
  }

  function step(d) {
    root.classList.remove('hint');
    want = (want + d + N) % N; back = d < 0;
    ask();
  }

  nav.forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () { step(b.classList.contains('hr-prev') ? -1 : 1); });
  });
  root.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });

  /* 좌우로 밀기 — 밀어서 넘긴 뒤 화살표가 한 번 더 눌리지 않게 바로 뒤따르는 누름 하나만 버린다 */
  var sx = null, sy = 0, swiped = false;
  root.addEventListener('pointerdown', function (e) { swiped = false; if (e.isPrimary && !e.button) { sx = e.clientX; sy = e.clientY; } });
  root.addEventListener('pointerup', function (e) {
    if (sx === null || !e.isPrimary) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) <= 60 || Math.abs(dx) < Math.abs(dy)) return;
    swiped = true; setTimeout(function () { swiped = false; }, 80);
    step(dx < 0 ? 1 : -1);
  });
  root.addEventListener('pointercancel', function () { sx = null; });
  root.addEventListener('click', function (e) { if (swiped) { swiped = false; e.stopPropagation(); e.preventDefault(); } }, true);

  root.classList.add('hint');
  setTimeout(function () { root.classList.remove('hint'); }, 3200);

  function rest() { for (var k = 1; k < N; k++) load(k); }
  if (document.readyState === 'complete') rest(); else window.addEventListener('load', rest);
})();
