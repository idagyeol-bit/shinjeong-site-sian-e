/* 신정개발 홈페이지 — 시안D 13차: 스크롤 움직임 (설정 look.scrollMotion, 모양은 css/site.css 맨 아래 '시안D 13차')
   문법은 둘뿐: 선이 한 번 그어진다 / 옅게 나타난다(자리 이동 없음).
   - 한 번만: 한 번 나타난 것은 다시 올라가도 사라지지 않는다(클래스를 붙이기만 하고 떼지 않는다).
   - 스크롤을 가로채지 않는다: 스크롤 위치를 읽기만 한다(passive). 속도 · 방향을 바꾸는 코드 없음.
   - 숨긴 처음 상태는 <html class="mo-on"> 일 때만(머리의 작은 스크립트가 붙임). 이 파일이 살아나면 window.__mo 로 알리고, 3초 안에 못 알리면 머리 스크립트가 mo-on 을 뗀다.
   - 움직임 줄이기(prefers-reduced-motion)면 css 가 처음 상태를 만들지 않고, 여기서는 끝난 모습의 클래스를 바로 붙인다.
   - 휴대폰(760px 이하)은 05(분야 상세 세로 선)만 — 나머지는 css 가 넓은 화면에서만 처음 상태를 만든다.
   01 메인 큰 숫자 · 02 주요 발주처 줄은 css 만으로 쪽을 열 때 한 번(여기 코드 없음).
   03 메인 다섯 단계 가로 선(.hsl) · 06 발주처별 실적 막대(.clb) · 07 연혁 줄(.c7-hx): 화면에 35% 들어오면 mo-in.
   05 분야 상세 작업 단계(ol.s6l-list): 화면 높이 60% 지점이 목록의 어디쯤인지 → --mo-p(0~1), 선이 지나간 단계에 mo-pass. */
(function () {
  'use strict';
  var html = document.documentElement;
  window.__mo = 1;
  html.classList.add('mo-on');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var hasIO = 'IntersectionObserver' in window;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* 화면에 thr 만큼 들어오면 한 번만 cb */
  function once(el, cb, thr) {
    if (!el) return;
    if (reduce || !hasIO) { cb(el); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting || e.intersectionRatio < thr) return; io.disconnect(); cb(el); });
    }, { threshold: [thr] });
    io.observe(el);
  }

  function start() {
    /* 03 메인 다섯 단계: 카드 줄(#hs)이 35% 들어오면 선이 그어지고, 동그라미 테두리가 차례로 초록 */
    $$('.hsl').forEach(function (line) {
      once(document.getElementById('hs') || line, function () { line.classList.add('mo-in'); }, 0.35);
    });

    /* 06 발주처별 실적: 표가 35% 들어오면 막대가 다 같이 왼쪽에서 한 번 자란다 */
    $$('.clb').forEach(function (list) {
      once(list, function () { list.classList.add('mo-in'); }, 0.35);
    });

    /* 07 연혁: 줄이 35% 들어오면 가로 선이 그어지고, 지금 보이는 해들이 차례로 제 색으로(해마다 0.14초) */
    $$('.c7-hx').forEach(function (hx) {
      once(hx, function () {
        var track = hx.querySelector('.c7-hx__track'), k = 0;
        if (track && !reduce) {
          var tr = track.getBoundingClientRect();
          $$('.c7-hx__y', track).forEach(function (y) {
            var r = y.getBoundingClientRect();
            if (r.right > tr.left + 4 && r.left < tr.right - 4) { y.style.setProperty('--mo-d', (k * 0.14).toFixed(2) + 's'); k++; }
          });
        }
        hx.classList.add('mo-in');
        var wait = reduce ? 0 : Math.max(800, (Math.max(k, 1) - 1) * 140 + 400) + 150;
        setTimeout(function () { hx.classList.add('mo-done'); }, wait);   // 끝나면 덧그린 선을 걷고 원래 선으로(모습은 같다)
      }, 0.35);
    });

    /* 05 분야 상세 작업 단계: 초록 세로 선의 길이는 스크롤 위치에 붙는다(줄어들지 않는다) */
    var lists = $$('ol.s6l-list');
    if (lists.length) {
      var tick = false;
      var update = function () {
        tick = false;
        var at = window.innerHeight * 0.6;
        lists.forEach(function (ol) {
          var r = ol.getBoundingClientRect();
          if (!r.height) return;
          var p = reduce ? 1 : Math.min(1, Math.max(0, (at - r.top) / r.height));
          if (p > (ol._mo || 0)) { ol._mo = p; ol.style.setProperty('--mo-p', p.toFixed(4)); }
          var end = r.top + r.height * (ol._mo || 0);
          Array.prototype.forEach.call(ol.children, function (li) {
            if (li._mo) return;
            var em = li.querySelector('em');
            if (!em) return;
            var e = em.getBoundingClientRect();
            if (e.top + e.height / 2 <= end + 1) { li._mo = 1; li.classList.add('mo-pass'); }
          });
        });
      };
      update();
      window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener('resize', update);
      window.addEventListener('load', update);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
