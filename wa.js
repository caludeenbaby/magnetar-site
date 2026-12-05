// MAGNETAR: one small fixed WhatsApp button (2026-12-05, hire-page brief). Loaded by intro/index and every world page.
// - A world running inside the intro shell's frame shows none (the shell already shows one), so there is never two.
// - It eats its own pointer / touch / click / key events, so kit.js gestures (swipe, outside-click, Enter, first Tab) never see them.
(function(){
  try{if(window.top!==window)return}catch(_){return}
  if(document.querySelector('.mgwa'))return;
  var T='Hi MAGNETAR, I saw your work and want to talk about a video.';
  var css='.mgwa{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:2147483000;width:48px;height:48px;border-radius:50%;background:#FF9F1C;color:#2B0F08;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(23,8,5,.4);transition:transform .15s,opacity .3s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'
   +'.mgwa svg{width:24px;height:24px;pointer-events:none}.mgwa:hover{transform:translateY(-2px)}.mgwa:focus-visible{outline:2px solid #F4EEE6;outline-offset:3px}'
   +'@media(pointer:coarse){.mgwa{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 58px)}}';
  function add(){
    if(document.querySelector('.mgwa'))return;
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var a=document.createElement('a');a.className='mgwa';a.href='https://wa.me/201015635673?text='+encodeURIComponent(T);
    a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Chat on WhatsApp');a.setAttribute('data-noswipe','');
    a.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.6-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3c.2.2 2.2 3.4 5.4 4.8 2 .9 2.8.9 3.8.8.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5l-.6-.5z"/></svg>';
    var stop=function(e){e.stopPropagation()};
    ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchmove','touchend','dblclick'].forEach(function(k){a.addEventListener(k,stop,{passive:true})});
    a.addEventListener('click',stop);
    a.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')e.stopPropagation()});
    document.body.appendChild(a);
  }
  if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();
