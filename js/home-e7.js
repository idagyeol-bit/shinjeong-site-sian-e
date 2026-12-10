/* js/home-e7.js — 시안E 7차(look.lightUnified): 메인 홈 사업분야 다섯 줄 ↔ 오른쪽 큰 사진. 다른 js(site.js · motion.js)는 그대로 둔다. */
(function(){
  var d=document;
  function $(s,r){return (r||d).querySelector(s)} function $$(s,r){return [].slice.call((r||d).querySelectorAll(s))}
  /* 메인 홈 · 사업분야: 줄에 마우스나 초점이 오면 오른쪽 큰 사진과 설명이 그 분야로 바뀐다 */
  var list=$('#nxb-list');
  if(list){
    var rows=$$('.nxb__row',list),imgs=$$('#nxb-ph img'),cap=$('#nxb-cap'),idx=$('#nxb-i'),cur=0;
    function pick(k){ if(k===cur) return; cur=k;
      rows.forEach(function(r,i){r.classList.toggle('is-on',i===k)});
      imgs.forEach(function(im,i){im.classList.toggle('is-on',i===k)});
      if(cap) cap.textContent=imgs[k].getAttribute('alt'); if(idx) idx.textContent=('0'+(k+1)).slice(-2); }
    rows.forEach(function(r,i){ r.addEventListener('mouseenter',function(){pick(i)}); r.addEventListener('focus',function(){pick(i)}); });
  }
})();
