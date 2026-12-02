// MAGNETAR worlds v3 — shared mock kit (placeholders only)
const $=s=>document.querySelector(s);
// diagnostics (invisible): a log of media errors/stalls the shell can hand to the page above when asked
window.MGL=window.MGL||[];const mgl=(t,x)=>MGL.push([Math.round(performance.now()),t,x||'']);try{performance.setResourceTimingBufferSize(2000)}catch(_){}
addEventListener('message',e=>{const d=e.data;if(!d||!d.mgdiag)return;const cut=s=>s.replace(/^.*\/_f\/[^/]+\//,'');
 const res=w=>{try{return w.performance.getEntriesByType('resource').map(r=>[cut(r.name),Math.round(r.startTime),Math.round(r.duration),Math.round(r.responseStart?r.responseStart-r.startTime:-1),r.transferSize,r.responseStatus||0])}catch(_){return[]}};
 const nav=w=>{try{return w.performance.getEntriesByType('navigation').map(n=>[Math.round(n.responseStart),Math.round(n.domContentLoadedEventEnd),Math.round(n.loadEventEnd)])}catch(_){return[]}};
 const o={href:cut(location.href),now:Math.round(performance.now()),nav:nav(window),log:MGL,wh:MGW,res:d.mgdiag>1?res(window):res(window).length};
 const F=typeof fr!=='undefined'&&fr;if(F){try{const w=F.f.contentWindow;o.fr={key:F.key,ready:F.ready,now:Math.round(w.performance.now()),nav:nav(w),log:w.MGL||[],wh:w.MGW||[],res:res(w)}}catch(_){}}
 try{e.source.postMessage({mgdiagR:JSON.stringify(o)},'*')}catch(_){}});
['error','stalled','waiting'].forEach(n=>document.addEventListener(n,e=>{const v=e.target;if(v&&(v.tagName==='VIDEO'||v.tagName==='IMG'))mgl(n+':'+v.tagName,(v.currentSrc||v.src||'').replace(/^.*\/_f\/[^/]+\//,'')+(v.error?' code'+v.error.code:''))},true));
const PH=innerWidth<700;                       // phone screenshot?
function mark(dot=true){let s='';for(let k=0;k<6;k++){const f=Math.pow(.71,k),w=49.5*f,h=88*f,sw=3.4*Math.pow(.887,k);
 s+=`<rect x="${(50-w/2).toFixed(3)}" y="${(50-h/2).toFixed(3)}" width="${w.toFixed(3)}" height="${h.toFixed(3)}" rx="${(h*.1).toFixed(3)}" fill="none" stroke="currentColor" stroke-width="${sw.toFixed(3)}" transform="rotate(${13*k} 50 50)"/>`}
 return `<svg viewBox="0 0 100 100">${s}${dot?'<circle cx="50" cy="50" r="2.9" fill="#FF9F1C"/>':''}</svg>`}
// seeded random
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const SH={sun:'<i class="s hill"></i><i class="s hill2"></i><i class="s sun"></i>',person:'<i class="s hd"></i><i class="s bd"></i>',
 ring:'<i class="s ring"></i>',bars:'<i class="s bar" style="top:58%"></i><i class="s bar" style="top:70%;right:40%"></i>',sq:'<i class="s sq"></i>',tri:'<i class="s tri"></i>',none:''};
const SHK=Object.keys(SH).filter(k=>k!=='none');
// tile({n,c,s,r,cls,lab,style,extra})
function tile(o){const n=o.n===''?'':String(o.n).padStart(2,'0');
 return `<div class="tl ${o.cls||''}" style="--c:${o.c};aspect-ratio:${o.r||'16/9'};${o.style||''}">${SH[o.s||'sun']}${n!==''?`<b>${n}</b>`:''}${o.lab?`<i>${o.lab}</i>`:''}${o.extra||''}</div>`}
function topbar(crumb,cur='WORK'){return `<div class="top"><span class="lg">${mark()}${PH?(crumb?'<b class=awb>‹ All worlds</b>':''):'MAGNETAR'}</span>${crumb&&!PH?`<span class="cr">${crumb}</span>`:''}
 <nav>${PH?'<span>Menu</span>':`<span class="wk${cur==='WORK'?' on':''}" role=button tabindex=0>Work</span><span class="pr" role=button tabindex=0>Prices</span><span class="cta" role=button tabindex=1>Start a project</span><span class="snd${SND?' on':''}" role=button tabindex=0>▮▮ Sound</span>`}</nav></div>`}
// a palette of flat placeholder colours (no pink)
const PAL={warm:['#C9673A','#8E3B22','#D9A05B','#6E4A3A','#B5533C','#E0B27A','#9C6B4E','#5C2E1F'],
 cool:['#3E5C76','#6B8FAE','#2F4858','#8FB4D9','#46627A','#5D7C8F','#294056','#7C9CB4'],
 mix:['#C9673A','#3E5C76','#D9A05B','#2F4858','#8E3B22','#6B8FAE','#7A8B5A','#B5533C','#46627A','#E0B27A','#5C6E4A','#9C6B4E'],
 grey:['#9AA2AA','#7E878F','#B7BDC2','#69727A','#A8AFB5','#8C949B','#C4C9CD','#5F676E']};
const pick=(a,i)=>a[i%a.length];
// ---- tests only ----
const WORLDS={contact:['Start a project','#FF9F1C'],ai:['AI Films','#F4EEE6'],real:['Real Shoots','#0F1113'],ads:['Ads','#F4EEE6'],music:['Music Videos','#10201B'],motion:['Motion','#121820'],posts:['Graphic Design','#F6F4EF']};
// make the logo + crumb go back to the hub
function linkHome(){const h=()=>{if(IN)mgOut('');else location.href='intro.html#hub'};const lg=document.querySelector('.top .lg');if(lg){lg.style.cursor='pointer';lg.onclick=h}
 const cr=document.querySelector('.top .cr');if(cr){cr.style.cursor='pointer';cr.innerHTML='<b>‹ All worlds</b><span>'+cr.innerHTML+'</span>';cr.onclick=h;cr.setAttribute('role','button');cr.tabIndex=0}}
// Esc = back to all the worlds, from anywhere in any world (one rule, no exceptions)
addEventListener('mousedown',e=>{if(e.button===3||e.button===4)e.preventDefault()});
addEventListener('mouseup',e=>{if(e.button!==3)return;e.preventDefault();if(IN&&mgOut.b)return;if(window.zOut&&zOut())return;if(IN)mgOut('');else go('hub')});
addEventListener('keydown',e=>{if(e.key!=='Escape'||!document.querySelector('.top .cr'))return;e.preventDefault();e.stopImmediatePropagation();if(window.zOut&&zOut())return;if(IN)mgOut('');else go('hub')},true);
// ---- v7: buttons work from the keyboard (Enter / Space), and a mouse click never leaves a focus ring behind ----
addEventListener('keydown',e=>{if(!(e.key==='Enter'||e.key===' '))return;const t=e.target;if(!t||!t.closest)return;
 const b=t.closest('button,[role=button],a[href]');if(!b)return;e.stopImmediatePropagation();if(b.tagName!=='BUTTON'&&b.tagName!=='A'){e.preventDefault();if(!e.repeat)b.click()}},true);
// hover only counts when the hand really moved after the last key (a resting mouse never fights the arrows)
let _kbAt=0,_mvAt=0,_xy='';addEventListener('keydown',()=>{_kbAt=performance.now()},true);
const _mv=e=>{const k=e.clientX+','+e.clientY;if(k===_xy)return;const was=_mvAt>_kbAt;_xy=k;_mvAt=performance.now();if(!was)setTimeout(rehover,0)};addEventListener('pointermove',_mv,true);addEventListener('pointerover',_mv,true);   // pointerover runs before mouseenter: the first move after a key already counts as mouse
window.HOV=()=>_mvAt>_kbAt;
// V23 a resting hand never loses the wheel. Chrome sends every notch of one wheel run (until the hand moves, or the wheel rests ~0.5 s)
// to the element that was under the mouse at the run's first notch. A step that takes that element off the page (the hover preview,
// the shot cells, the world frame) swallowed the next notches. So every wheel target gets a listener of its own: once it is off the
// page, it hands the notch to whatever is under the mouse now. MGW = the last notches and what became of them (read with mgdiag).
window.MGW=[];const mgw=(dy,c)=>{MGW.push([Math.round(performance.now()),Math.round(dy),c]);if(MGW.length>150)MGW.shift()};
const _wkS=new WeakSet(),wheelKeep=el=>{if(!el||!el.addEventListener||_wkS.has(el))return;_wkS.add(el);el.addEventListener('wheel',_wLost,{passive:false})};
function _wLost(e){if(e.currentTarget.isConnected)return;e.preventDefault();e.stopImmediatePropagation();mgw(e.deltaY,'lost');
 const p=(_xy||'').split(',').map(Number),ok=p.length===2&&p.every(isFinite),x=ok?p[0]:innerWidth/2,y=ok?p[1]:innerHeight/2;
 (document.elementFromPoint(x,y)||document.body).dispatchEvent(new WheelEvent('wheel',{deltaX:e.deltaX,deltaY:e.deltaY,deltaMode:e.deltaMode,clientX:x,clientY:y,bubbles:true,cancelable:true,composed:true}))}
addEventListener('wheel',e=>{const t=e.target;if(t&&t.nodeType===1)wheelKeep(t)},{capture:true,passive:true});
// hover follows the hand: an item that slid under a resting cursor, or that the cursor entered while a move was running,
// takes the hover as soon as the world is free again (end of a step, arrival) or the hand moves after the keys
function rehover(){if(!HOV()||!_xy)return;const [x,y]=_xy.split(',').map(Number),t=document.elementFromPoint(x,y);if(!t)return;
 for(let e=t;e&&e!==document.body;e=e.parentElement)if(typeof e.onmouseenter==='function'){if(!e.classList.contains('fo')&&!e.classList.contains('cur'))e.onmouseenter.call(e,new MouseEvent('mouseenter',{clientX:x,clientY:y}));return}
 t.dispatchEvent(new MouseEvent('mouseover',{bubbles:true,clientX:x,clientY:y}))}
window.rehover=rehover;const _hand=xy=>{if(!xy)return;_xy=xy;_mvAt=performance.now();setTimeout(rehover,0)};
// Tab with nothing focused always starts at Start a project (a click elsewhere does not change where Tab begins)
addEventListener('keydown',e=>{if(e.key!=='Tab'||document.querySelector('#ct.on'))return;const a=document.activeElement;if(a&&a!==document.body&&a!==document.documentElement)return;
 const c=document.querySelector('.top .cta');if(c&&getComputedStyle(c).visibility!=='hidden'){e.preventDefault();c.focus()}},true);
addEventListener('click',e=>{if(e.detail>0&&e.target.closest){const b=e.target.closest('button,[role=button]');if(b)setTimeout(()=>b.blur(),0)}},true);
// Work = all the worlds · Start a project = the orange ending, from anywhere
function ctaGo(t,kb){const r=t.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 if(IN)parent.postMessage({mg:'contact',x,y,kb},'*');else if(window.openCt)openCt(x,y,null,kb);else go('contact')}
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.top .wk,.top .cta,.top .pr');if(!t)return;
 if(t.classList.contains('wk')){if(IN)mgOut('');else if(window.toHub)toHub();else go('hub');return}
 ctaGo(t,e.detail===0)});
// v8: Start a project in every world, bottom-left. A world calls CTA.set(true) when a film / piece is open.
const CTA=(()=>{let el=null,deep=false,txt='';
 function draw(){if(!el)return;const t=deep?'Want one like this?':'Let’s make yours';if(t===txt)return;const sw=!!txt;txt=t;
  el.innerHTML=`<span><small>${t}</small><b>Start a project</b></span><i>→</i>`;if(sw){el.classList.remove('sw');void el.offsetWidth;el.classList.add('sw')}}
 function mk(){if(el||PH||!document.querySelector('.top .cr'))return;el=document.createElement('div');el.className='wcta';el.setAttribute('role','button');el.tabIndex=0;
  el.setAttribute('aria-label','Start a project');document.body.appendChild(el);draw();
  ['pointerdown','mousedown','wheel'].forEach(n=>el.addEventListener(n,e=>e.stopPropagation()));
  el.addEventListener('click',e=>{e.stopPropagation();ctaGo(el,e.detail===0)});setTimeout(()=>el.classList.add('on'),700)}
 addEventListener('load',mk);
 return{set(d){deep=!!d;mk();draw()}}})();
// on-screen ‹ › for the deep levels (a mouse without a sideways wheel can still go next)
function zarrows(fn){const el=document.createElement('div');el.className='zar';
 el.innerHTML='<button class=l aria-label="Previous" tabindex=-1>‹</button><button class=r aria-label="Next" tabindex=-1>›</button>';document.body.appendChild(el);
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();sfx('tick',{vol:.8});fn(b.classList.contains('l')?-1:1)});
 el.addEventListener('pointerdown',e=>e.stopPropagation());
 return {el,show(v){el.classList.toggle('on',!!v)}}}
// ---- v6: one grammar in every world ----
// scroll down (or ↓ / Enter) = closer, more detail · scroll up (or ↑) = back out, and from the top: all the worlds
// ← → (or a sideways swipe) = next / previous · Esc = one step back. One step per gesture: a trackpad's long glide counts once.
// v9 jelly: a mouse-wheel notch is one step at once (110 ms apart), a change of direction acts at once,
// a trackpad glide still counts once. After the world asked to leave, the wheel / keys only turn the camera around.
var CARRY=0;
// the wheel follows the camera: with a still mouse Chrome keeps sending the wheel to where the gesture began (until ~0.5 s
// after the last notch), even after the camera moved. A world that is not the one on screen (LIVE) hands every wheel to
// the shell; the shell hands its wheel to the world on screen (mg 'wh'), replayed under the cursor as if it landed here.
var LIVE=0,_fw=0;
addEventListener('wheel',e=>{if(!IN||_fw||(LIVE&&!mgOut.b))return;e.preventDefault();e.stopImmediatePropagation();const k=e.deltaMode?40:1;mgw(e.deltaY*k,'up');
 parent.postMessage({mg:'wh',dx:e.deltaX*k,dy:e.deltaY*k,ago:performance.now()-(e.timeStamp||performance.now())},'*')},{capture:true,passive:false});
function _whIn(d){if(!LIVE||mgOut.b)return;const p=(d.xy||_xy||'').split(',').map(Number),ok=p.length===2&&p.every(isFinite),x=ok?p[0]:innerWidth/2,y=ok?p[1]:innerHeight/2;
 const t=document.elementFromPoint(x,y)||document.body,ev=new WheelEvent('wheel',{deltaX:d.dx,deltaY:d.dy,deltaMode:0,clientX:x,clientY:y,bubbles:true,cancelable:true,composed:true});
 _fw=1;try{t.dispatchEvent(ev)}finally{_fw=0}if(!ev.defaultPrevented)scrollBy(d.dx,d.dy)}
// V24 touchpads. A mouse wheel sends separate notches; a touchpad sends a dense stream: the fingers (speed rises), the lift, then
// momentum (a long smooth slowdown). A NEW flick is a fresh rise of speed after that slowdown or after a short pause - it used to wait
// for a full 0.2 s of silence, so quick flicks in a row did nothing until the hand moved. Speeds come from the events' own time stamps
// (px per ms), so a lump Chrome merges while the page is busy does not look like a new flick.
function wFlow(){let t=-1e9,v0=0,pk=0,dip=0,lo=0,at=-1e9,mn=110,dn=0,H=[];
 const f=(dy,ts)=>{const dt=ts-t;t=ts;const a=Math.abs(dy),wasD=dn;let fresh=false;dn=dt<35;
  if(dt>200)H=[];H.push([ts,a]);while(H.length>2&&H[1][0]<=ts-40)H.shift();   // speed over the last 40 ms: uneven event spacing is not a new flick
  let s=0;for(let i=H.length>1?1:0;i<H.length;i++)s+=H[i][1];const v=s/Math.min(80,Math.max(8,H.length>1?ts-H[0][0]:dt));
  if(dt>200)fresh=true;
  else if(!dn&&!wasD&&a>=50)fresh=ts-at>mn;                                   // a notch of a mouse wheel
  else if(!dip){if(!dn||v<pk*.6){dip=1;lo=v}else if(v>pk)pk=v}                // dense: wait for the slowdown (or a pause) ...
  else{lo=Math.min(lo,v);if(v>lo*2+.3&&v>=v0&&ts-at>Math.max(mn,140))fresh=true}   // ... then a fresh rise = a new flick
  v0=v;return {dt,ts,fresh,dense:dn||wasD}};
 f.mark=(ts,m)=>{at=ts;mn=m||110;pk=0;dip=0;lo=0};return f}
const WF=wFlow();
function zctl(o){let acc=0,accX=0,sd=0,lk=0,lkX=0;
 addEventListener('wheel',e=>{e.preventDefault();const now=performance.now(),ts=e.timeStamp||now;
  const k=e.deltaMode?40:1,dx=e.deltaX*k,dy=e.deltaY*k,w=WF(Math.abs(dy)>=Math.abs(dx)?dy:dx,ts);
  if(mgOut.b){mgw(dy,'rev');if(IN&&Math.abs(dy)>=8)parent.postMessage({mg:'rev',d:dy>0?1:-1},'*');return}
  if(Date.now()<CARRY){if(dy>0&&!(w.dense&&w.fresh)){CARRY=Date.now()+220;mgw(dy,'tail');return}CARRY=0}            // the tail of the flick that brought us in
  if(w.dt>200){acc=0;accX=0;sd=0;lk=0;lkX=0}
  if(o.x&&Math.abs(dx)>Math.abs(dy)){if(lkX){if(w.fresh)lkX=0;else return}accX+=dx;if(Math.abs(accX)>60){o.x(Math.sign(accX));accX=0;lkX=1;WF.mark(ts,120)}return}
  const d=Math.sign(dy);if(!d)return;if(d!==sd){acc=0;lk=0;sd=d}
  if(lk){if(w.fresh){lk=0;acc=0}else{mgw(dy,'lock');return}}acc+=dy;if(Math.abs(acc)>34){o.y(d);mgw(dy,'step');acc=0;sd=d;lk=1;WF.mark(ts)}else mgw(dy,'acc')},{passive:false});
 addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key;
  if(mgOut.b){if(IN&&(k==='ArrowDown'||k==='Enter'||k==='ArrowUp'||k==='Escape')){e.preventDefault();parent.postMessage({mg:'rev',d:k==='ArrowDown'||k==='Enter'?1:-1},'*')}return}
  if((k==='ArrowDown'||k==='ArrowUp'||k==='Enter')&&e.repeat){e.preventDefault();return}
  if(k==='ArrowDown'||k==='Enter'){e.preventDefault();o.y(1)}else if(k==='ArrowUp'){e.preventDefault();o.y(-1)}
  else if(o.x&&k==='ArrowRight'){e.preventDefault();o.x(1)}else if(o.x&&k==='ArrowLeft'){e.preventDefault();o.x(-1)}
  else if(o.key)o.key(e)});
 zswipe(o)}
// V28 phones: a swipe is decided after 36 px and makes ONE step; the page never scrolls or pulls to refresh under it
function zswipe(o,when){let t0=null;const SKIP='.top,.zr,.door,.wcta,.coach,input,textarea,select,[data-noswipe]';
 const free=el=>{for(let e=el;e&&e.nodeType===1&&e!==document.body;e=e.parentElement){if(e.matches(SKIP))return 0;const cs=getComputedStyle(e);
   if(/auto|scroll/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+2||/auto|scroll/.test(cs.overflowX)&&e.scrollWidth>e.clientWidth+2)return 0}return 1};
 addEventListener('touchstart',e=>{const p=e.touches[0];t0=e.touches.length===1&&(!when||when())&&free(e.target)?{x:p.clientX,y:p.clientY,done:0}:null},{passive:true});
 addEventListener('touchmove',e=>{if(!t0)return;if(e.cancelable)e.preventDefault();if(t0.done)return;const p=e.touches[0],dx=p.clientX-t0.x,dy=p.clientY-t0.y,ax=Math.abs(dx),ay=Math.abs(dy);
   if(Math.max(ax,ay)<36)return;t0.done=1;
   if(ay>=ax){const d=dy<0?1:-1;if(mgOut.b){if(IN)parent.postMessage({mg:'rev',d},'*');return}o.y(d)}
   else if(o.x&&!mgOut.b)o.x(dx<0?1:-1)},{passive:false});
 ['touchend','touchcancel'].forEach(n=>addEventListener(n,()=>{t0=null},{passive:true}))}
// V28 phones, worlds that scroll natively (Ads, Posts): at the very top, pulling DOWN = all the worlds (the wheel-up rule, by finger)
function pullOut(fn,when){let p=null;
 addEventListener('touchstart',e=>{const t=e.touches[0];p=e.touches.length===1&&scrollY<=2&&(!when||when())&&!e.target.closest('.top,input,textarea,select')?{x:t.clientX,y:t.clientY}:null},{passive:true});
 addEventListener('touchmove',e=>{if(!p)return;const t=e.touches[0],dy=t.clientY-p.y,dx=t.clientX-p.x;if(dy<-10||Math.abs(dx)>Math.abs(dy)+10){p=null;return}if(dy>70){p=null;fn()}},{passive:true});
 ['touchend','touchcancel'].forEach(n=>addEventListener(n,()=>{p=null},{passive:true}))}
// where you are: a small rail on the right, one dot per depth; click a dot to go straight there
function zrail(onPick){const el=document.createElement('div');el.className='zr';document.body.appendChild(el);let L='';
 el.onclick=e=>{const s=e.target.closest('span');if(s&&onPick)onPick(+s.dataset.j)};
 return {el,set(names,i){dsnd(i);const k=names.join('|');if(k!==L){L=k;el.innerHTML=names.map((n,j)=>`<span data-j=${j}><em>${n}</em><i></i></span>`).join('')}
  [...el.children].forEach((c,j)=>{c.classList.toggle('on',j===i);c.classList.toggle('past',j<i)})}}}
// the line at the bottom that says what the next step does
function zhint(){const el=document.createElement('div');el.className='zh';document.body.appendChild(el);
 return t=>{if(!FINE)t=tw(t);if(el.dataset.t===t)return;el.dataset.t=t;el.classList.remove('on');clearTimeout(el.tm);el.tm=setTimeout(()=>{el.innerHTML=t;el.classList.add('on')},180)}}
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, easeOut=t=>1-Math.pow(1-t,3), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
// ---- site flow (final build): one gesture per world, every world hands you to the next ----
WORLDS.hub=['All the worlds','#2B0F08'];WORLDS.intro=['Intro','#2B0F08'];
const NEXT={ai:'real',real:'ads',ads:'music',music:'motion',motion:'posts',posts:'contact'};
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
// V28 touch words: scroll ↓ = swipe ↑, click = tap, point at = tap; keyboard-only parts (Space, Esc, Enter, Tab) drop out
function tw(t){t=t.replace(/ \/ Enter/g,'').replace('Point at a drawing to see the shot','Tap a drawing to watch from it').replace(/Point at a cut to play it  ·  click or <b>Enter<\/b> to watch from there/,'Tap a cut to watch from there').replace(/ or <b>Enter<\/b>/g,'').replace(/<b>↑ \/ Esc<\/b>/g,'<b>↑</b>').replace(/<b>↓ \/ →<\/b>/g,'<b>↓</b>');
 t=t.split('  ·  ').filter(s=>!/<b>(Space|Esc|Enter|Tab)<\/b>/.test(s)).join('  ·  ');
 return t.replace(/([Ss])croll ([↓↑])/g,(m,s,a)=>(s==='S'?'Swipe ':'swipe ')+(a==='↓'?'↑':'↓')).replace(/<b>([↓↑])<\/b>/g,(m,a)=>'<b>Swipe '+(a==='↓'?'↑':'↓')+'</b>')
  .replace(/(<b>)?← →/g,(m,b)=>b?'<b>Swipe ← →':'swipe ← →').replace(/\bclick\b/g,'tap').replace(/\bClick\b/g,'Tap').replace(/Point at /g,'Tap ').replace(/point at /g,'tap ').replace(/\bScroll\b/g,'Swipe').replace(/\bscroll\b/g,'swipe')}
function go(key){if(IN){mgOut(key);return}if(go.b)return;go.b=1;const c=document.createElement('i');c.className='wipe';c.style.background=WORLDS[key][1];document.body.appendChild(c);
 requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('on')));
 setTimeout(()=>{if(/stay/.test(location.search)){window.__went=key;return}location.href=key==='hub'?'intro.html#hub':key==='contact'?'intro.html#contact':key+'.html'},430)}
addEventListener('pageshow',e=>{if(e.persisted){go.b=0;document.querySelectorAll('.wipe').forEach(w=>w.remove())}});
// how-to card: big in the middle for a moment, then it docks small at the bottom and stays
// coach({d:[[['Space'],'play · pause'],[['←','→'],'previous · next film']], p:[[['Swipe ← →'],'next film']]})
function coach(o){const L=FINE?o.d:o.p,el=document.createElement('div');el.className='coach';
 if(FINE&&!o.keep){el.done=()=>{};return el}
 el.innerHTML=L.map(([k,t])=>`<span class=ci><span class=ks>${k.map(x=>`<kbd>${x}</kbd>`).join('')}</span><em>${t}</em></span>`).join('');
 document.body.appendChild(el);if(o.dock)el.classList.add('dock');let tm=setTimeout(()=>el.done(),o.t||2800);
 el.done=()=>{clearTimeout(tm);el.classList.add(o.gone?'gone':'dock')};
 ['keydown','wheel','pointerdown'].forEach(t=>addEventListener(t,()=>setTimeout(el.done,600),{once:true,passive:true}));return el}
// "next world" bar that fills while you keep doing the world's gesture past its end
function door(key,verb){const el=document.createElement('div');el.className='door';
 el.innerHTML=key==='contact'?`<small>${verb||'Keep going'} · the end</small><b>Start a project</b><i><u></u></i>`:IN?`<small>${verb||'Keep going'} · back out</small><b>All the worlds</b><i><u></u></i>`:`<small>${verb||'Keep going'} · next world</small><b>${WORLDS[key][0]}</b><i><u></u></i>`;document.body.appendChild(el);
 return {el,set(v){v=clamp(v,0,1);el.classList.toggle('on',v>.001);el.querySelector('u').style.width=(v*100).toFixed(1)+'%';if(v>=1)go(key)}}}
// ---- one shot: every world runs inside the shell (intro.html) as a card the camera flies into ----
// ?in = this world is inside the shell: its end (door / ‹ Worlds) asks the shell to pull the camera back out.
var IN=/[?&]in(=1)?(&|$)/.test(location.search);if(!IN)LIVE=1;if(IN)document.documentElement.classList.add('in');
// ?pk=1 = the shell loads this world ahead, unseen, while the ring rests on its card: it builds itself, but plays no film,
// buffers no film and makes no sound until the camera flies in (unpark)
var PARK=IN&&/[?&]pk=1/.test(location.search);const _pk={q:new Set(),pl:[],mo:null,play:HTMLMediaElement.prototype.play,pause:HTMLMediaElement.prototype.pause};
if(PARK){const P=HTMLMediaElement.prototype;P.play=function(){if(!PARK)return _pk.play.call(this);_pk.q.add(this);return Promise.resolve()};
 P.pause=function(){_pk.q.delete(this);return _pk.pause.call(this)};
 const lite=v=>{if(v.preload!=='none'){_pk.pl.push([v,v.preload]);v.preload='none'}};
 _pk.mo=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeName==='VIDEO')lite(n);else if(n.querySelectorAll)n.querySelectorAll('video').forEach(lite)}});
 _pk.mo.observe(document.documentElement,{childList:true,subtree:true})}
function unpark(){if(!PARK)return;PARK=false;const P=HTMLMediaElement.prototype;P.play=_pk.play;P.pause=_pk.pause;_pk.mo.disconnect();
 _pk.pl.forEach(([v,p])=>{v.preload=p});_pk.pl=[];_pk.q.forEach(v=>{if(v.isConnected)vplay(v)});_pk.q.clear()}
function mgOut(next){if(mgOut.b)return;mgOut.b=1;parent.postMessage({mg:'out',next:next||''},'*')}
// one sound switch for the whole site (top bar "Sound"); videos start muted, as browsers require
var SND=(()=>{try{return localStorage.mg_snd!=='0'}catch(e){return true}})();const sndL=[];
function onSnd(f){sndL.push(f);f(SND)}
function setSnd(v,quiet){SND=!!v;try{localStorage.mg_snd=SND?'1':'0'}catch(e){}sndL.forEach(f=>f(SND));
 document.querySelectorAll('.top .snd').forEach(e=>e.classList.toggle('on',SND));
 if(!quiet){if(IN)parent.postMessage({mg:'snd',on:SND},'*');const f=document.querySelector('#wf iframe');if(f)f.contentWindow.postMessage({mg:'snd',on:SND},'*');if(SND)sfx('pop')}}
addEventListener('message',e=>{if(e.data&&e.data.mg==='snd')setSnd(e.data.on,1)});
// v8: UI sounds - short and soft (media/sfx, made by make_sfx.py), one switch (Sound). A world asks the shell to play them,
// so the whole site has one audio context. open = the MAGNETAR sonic logo's ending (the signature, on Start a project).
const SFX=(()=>{const N=['tick','pop','in','out','slide','pick','no','send','open','close','logo','race','rise','suck'],AC=window.AudioContext||window.webkitAudioContext;
 let ac=null,ld=null,alt=0;const buf={},last={};
 function ctx(){if(!AC)return null;if(!ac)try{ac=new AC()}catch(e){return null}if(ac.state==='suspended')ac.resume().catch(()=>{});return ac}
 // Web Audio first (exact levels, pitch); if a host blocks fetch, fall back to plain <audio> like the films use
 const el={};
 function load(){if(ld)return ld;const a=ctx(),E=n=>{const e=new Audio('media/sfx/'+n+'.mp3');e.preload='auto';el[n]=e};
  ld=Promise.all(N.map(n=>!a?E(n):fetch('media/sfx/'+n+'.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>a.decodeAudioData(b,ok,no))).then(d=>{buf[n]=d}).catch(()=>E(n))))
   .then(()=>{window.__sfxN=Object.keys(buf).length+'b'+Object.keys(el).length+'e'});return ld}
 function play(n,o){o=o||{};if(!SND)return;const a=ctx(),t=performance.now();if(last[n]&&t-last[n]<(n==='tick'?45:90))return;if(n==='slide'&&last.open&&t-last.open<650)return;last[n]=t;
  if(n==='logo'&&a&&a.state!=='running'){const t1=t;a.addEventListener('statechange',function f(){if(a.state!=='running')return;a.removeEventListener('statechange',f);
   const off=(performance.now()-t1)/1000;if(buf.logo&&off<2.6&&SND){const s=a.createBufferSource(),g=a.createGain();s.buffer=buf.logo;g.gain.value=Math.min(2,o.vol==null?1:o.vol);s.connect(g);g.connect(a.destination);s.start(0,off);window.__logoOff=off}});
   window.__sfx=(window.__sfx||[]).concat('logo~');return}
  if(a&&a.state!=='running'&&navigator.userActivation&&!navigator.userActivation.isActive)return;   // V29 never queue a burst
  const go=()=>{let r=o.rate||1;if(n==='tick'){alt^=1;if(alt)r*=1.06}const v=o.vol==null?1:o.vol,b=buf[n];
   if(b&&a){const s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=Math.min(2,v);s.connect(g);g.connect(a.destination);s.start()}
   else if(el[n]){const c=el[n].cloneNode();c.volume=Math.min(1,v);c.playbackRate=r;c.play().catch(()=>{})}else return;
   window.__sfx=(window.__sfx||[]).concat(n)};
  if(buf[n]||el[n])go();else load().then(()=>{if(performance.now()-t<(n==='open'?1200:300))go()})}
 if(!IN)['pointerdown','pointerup','touchend','click','keydown'].forEach(e=>addEventListener(e,()=>{if(SND){ctx();load()}},{capture:true,passive:true}));
 // decode early (a suspended context can decode), so even a first click on Start a project gets its sound
 if(!IN)addEventListener('load',()=>setTimeout(()=>{if(SND){ctx();load()}},900));
 // V29 the hold hum (Youssef: the old hold sound comes back): a live voice that rises with the hold, l = 0..1.
 // Low-passed noise (200 Hz -> 1.9 kHz, no hiss) + a soft sine 44 -> 74 Hz, from the first intro (core_v4 hold()).
 let hm=null;
 function hum(l){l=Math.max(0,Math.min(1,l||0));const a=ac;
  if(!hm){if(l<.01||!SND||!a||a.state!=='running')return;
   const b=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const n=a.createBufferSource(),lp=a.createBiquadFilter(),g=a.createGain(),o=a.createOscillator(),og=a.createGain();
   n.buffer=b;n.loop=true;lp.type='lowpass';lp.Q.value=.9;lp.frequency.value=200;g.gain.value=.0001;o.type='sine';o.frequency.value=44;og.gain.value=.0001;
   n.connect(lp);lp.connect(g);g.connect(a.destination);o.connect(og);og.connect(a.destination);n.start();o.start();hm={n,lp,g,o,og,z:0}}
  const t=a.currentTime,v=SND?l:0;hm.lp.frequency.setTargetAtTime(200+1700*v*v,t,.05);hm.g.gain.setTargetAtTime(.0001+HUMG[0]*v,t,.05);
  hm.o.frequency.setTargetAtTime(44+30*v,t,.08);hm.og.gain.setTargetAtTime(.0001+HUMG[1]*v,t,.08);
  if(v<.005){const k=performance.now();if(!hm.z)hm.z=k;else if(k-hm.z>900){const h=hm;hm=null;try{h.n.stop();h.o.stop()}catch(e){}}}else hm.z=0}
 return {play,hum}})();
var HUMG=[.026,.022];   // V29 hum gains (noise, sine): measured in tests/q_hum.py

// named sfx inside kit (music.html has its own `snd` variable); the shell's old calls use window.snd
function sfx(n,o){if(PARK)return;_sfxAt=performance.now();if(n==='step')n='slide';else if(n==='back'){n='slide';o=Object.assign({rate:.92},o)}if(IN)parent.postMessage({mg:'sfx',n,o:o||null},'*');else SFX.play(n,o)}
window.snd=sfx;
// V27 every control answers (Youssef): a real click on anything clickable that made no sound of its own gets a soft press.
// Clickable = a button / link / role=button, or anything showing the hand cursor (cards, rail items, players, the top bar).
var _sfxAt=0;
addEventListener('click',e=>{if(!e.isTrusted||!SND)return;let t=e.target,ok=0;
 for(let i=0;t&&t.nodeType===1&&i<6;i++,t=t.parentElement)if(t.matches('button,a[href],[role=button],summary,label')||getComputedStyle(t).cursor==='pointer'){ok=1;break}
 if(!ok)return;const t0=performance.now();setTimeout(()=>{if(_sfxAt<t0-1)sfx('pop',{vol:.8})},90)},true);
if(!IN)addEventListener('message',e=>{const d=e.data;if(d&&d.mg==='sfx')SFX.play(d.n,d.o)});
// a level deeper = in, a level back = out (worlds without a rail call dsnd themselves)
let _dl=null;function dsnd(d){if(_dl!==null&&d!==_dl)sfx(d>_dl?'in':'out',{vol:.6});_dl=d}
// ← → inside a world: a soft tick
addEventListener('keydown',e=>{if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&document.querySelector('.top .cr')&&!(e.target&&e.target.closest&&e.target.closest('input,textarea')))sfx('tick',{vol:e.repeat?.45:.8})});
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.top .snd'))setSnd(!SND)});
// a real film: <video> with its poster; follows the sound switch; play() never throws
function vtag(id,cls,loop=true){return `<video class="${cls||''}" src="media/${id}.mp4?v=44" poster="media/${id}.webp?v=44" muted playsinline ${loop?'loop':''} preload=auto></video>`}
function vbind(v){onSnd(on=>{v.muted=!on});return v}
function vplay(v){if(!v)return;v.muted=!SND;const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(()=>{})});
 // a film that shows its still and never moves (a stuck download): reload it once, from where it is
 clearTimeout(v._wd);const t0=v.currentTime,s0=v.src;v._wd=setTimeout(()=>{if(v.paused||v.currentTime!==t0||v.src!==s0||!v.isConnected||v._wdS===s0)return;
  v._wdS=s0;v.src=s0;v.currentTime=t0;vplay(v)},4000)}
// a hover preview lets go of its film before the big player asks for the same file (Chrome makes the second one wait)
function vfree(v,src){if(v&&v.src&&v.src.endsWith(src)){v.pause();v.removeAttribute('src');v.load()}}
// tell the shell this world has loaded and painted, so the camera can fly into it
if(IN){let _rs=0;const _rd=()=>{if(_rs)return;_rs=1;parent.postMessage({mg:'ready'},'*')},_rp=()=>{requestAnimationFrame(()=>requestAnimationFrame(_rd));setTimeout(_rd,150)};
 addEventListener('DOMContentLoaded',()=>{Promise.race([document.fonts?document.fonts.ready:0,new Promise(r=>setTimeout(r,250))]).then(_rp)});addEventListener('load',_rd)}
// a key the shell caught while this world was open: replay it here, as if it was pressed here
// the shell put the orange page over this world: hush its films, and wake them when it goes
const hush={l:[]};if(IN)addEventListener('message',e=>{const d=e.data;if(!d||e.source!==parent)return;
 if(d.mg==='hush'){LIVE=0;hush.l=[...document.querySelectorAll('video')].filter(v=>!v.paused);hush.l.forEach(v=>v.pause())}
 if(d.mg==='wake'){hush.l.forEach(v=>vplay(v));hush.l=[]}
 if(d.mg==='unpark'){unpark();if(d.m)_hand(d.xy)}
 if(d.mg==='live')LIVE=1;if(d.mg==='wh')_whIn(d);
 if(d.mg==='arr'){LIVE=1;mgOut.b=0;if(d.c){CARRY=Date.now()+220;WF.mark(performance.now())}if(d.m)_hand(d.xy)}});
if(IN)addEventListener('message',e=>{const d=e.data;if(!d||d.mg!=='key'||e.source!==parent)return;
 (document.body||document).dispatchEvent(new KeyboardEvent(d.up?'keyup':'keydown',{key:d.key,code:d.code,repeat:d.repeat,shiftKey:d.shift,bubbles:true,cancelable:true}))});
// V28 phones held sideways: one calm screen asks to turn the phone upright (the worlds are built for a standing phone).
// Touches on it never reach the page underneath.
if(!IN)addEventListener('DOMContentLoaded',()=>{const t=document.createElement('div');t.className='turn';
 t.innerHTML='<i></i><b>Turn your phone upright</b><span>The worlds are made for a standing phone</span>';
 ['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','wheel','click'].forEach(n=>t.addEventListener(n,e=>e.stopPropagation(),{passive:true}));
 document.body.appendChild(t)});

// V30 the film controls: one bar for every page. It finds the big film on screen (a third of the screen or more)
// and sits on its bottom edge: play, −10, +10, time, a seek line you can drag, sound, full screen.
// A page may mark points on the line (pencil shots, cuts) with video.dataset.marks = "t1,t2,…" (seconds).
(function(){if(/intro\.html/.test(location.pathname))return;
 // V42 (his note: the bar was too small to see on a laptop): the seek line gets its own full-width row on top,
 // 4 px thick (6 on hover) in tungsten with a 14 px knob; buttons 14 px text in 36 px targets; darker backdrop.
 const css=`#vc{position:fixed;z-index:2500;display:flex;flex-wrap:wrap;align-items:center;gap:2px;padding:46px 10px 8px;box-sizing:border-box;
  background:linear-gradient(rgba(23,8,5,0),rgba(23,8,5,.62) 42%,rgba(23,8,5,.92));
  color:#F4EEE6;font:400 14px Outfit,system-ui,sans-serif;opacity:0;pointer-events:none;transition:opacity .35s;border-radius:0 0 10px 10px;font-variant-numeric:tabular-nums}
 #vc.on{opacity:1;pointer-events:auto}#vc button{background:none;border:0;color:inherit;font:inherit;padding:0 8px;height:36px;min-width:36px;line-height:36px;cursor:pointer;border-radius:8px}
 #vc button:hover{background:rgba(244,238,230,.14)}#vc .pp{font-size:15px}
 #vc .t{padding:0 3px 0 8px;white-space:nowrap}#vc .d{padding-left:0;opacity:.62}#vc .d:before{content:'/ '}#vc .mu{margin-left:auto}
 #vc .sk{order:-1;flex:1 0 100%;position:relative;height:22px;cursor:pointer;margin-bottom:2px}
 #vc .sk:before{content:'';position:absolute;left:0;right:0;top:9px;height:4px;background:rgba(244,238,230,.32);border-radius:4px}
 #vc .sk u{position:absolute;left:0;top:9px;height:4px;background:#FF9F1C;width:0;border-radius:4px}
 #vc .sk u:after{content:'';position:absolute;right:-7px;top:-5px;width:14px;height:14px;border-radius:50%;background:#FF9F1C}
 #vc .sk i{position:absolute;top:6px;width:2px;height:10px;margin-left:-1px;background:rgba(143,180,217,.85)}
 #vc .sk:hover:before,#vc .sk:hover u{top:8px;height:6px}#vc .sk:hover u:after{top:-4px}
 #vc .sk b{position:absolute;bottom:24px;transform:translateX(-50%);font-weight:400;font-size:12px;background:#170805;padding:4px 8px;border-radius:6px;opacity:0;pointer-events:none}
 #vc .sk:hover b{opacity:1}#vc.nar .bk,#vc.nar .fw{display:none}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const el=document.createElement('div');el.id='vc';el.setAttribute('data-noswipe','');
 el.innerHTML='<button class=pp aria-label="Play or pause">❚❚</button><button class=bk aria-label="Back 10 seconds">−10</button><button class=fw aria-label="Forward 10 seconds">+10</button><span class=t>0:00</span><div class=sk><u></u><b>0:00</b></div><span class="t d">0:00</span><button class=mu aria-label="Sound">♪</button><button class=fs aria-label="Full screen">⤢</button>';
 ['pointerdown','pointerup','click','dblclick','touchstart','touchend','wheel'].forEach(n=>el.addEventListener(n,e=>e.stopPropagation(),{passive:n!=='wheel'&&n!=='click'}));
 addEventListener('DOMContentLoaded',()=>document.body.appendChild(el));if(document.body)document.body.appendChild(el);
 const q=s=>el.querySelector(s),sk=q('.sk'),fmt=t=>{t=Math.max(0,t||0);return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')};
 let v=null,mk='',drag=false,lastMove=performance.now();
 function pick(){let best=null,ba=0;const A=innerWidth*innerHeight;
  document.querySelectorAll('video').forEach(x=>{if(!x.isConnected||!(x.currentSrc||x.src))return;const r=x.getBoundingClientRect(),w=Math.min(r.right,innerWidth)-Math.max(r.left,0),h=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);
   if(w<=0||h<=0)return;const cs=getComputedStyle(x);if(cs.visibility==='hidden'||+cs.opacity<.5)return;const a=w*h;if(a>ba){ba=a;best=x}});
  return ba>A*.11?best:null}
 function seek(e){if(!v||!v.duration)return;const r=sk.getBoundingClientRect();v.currentTime=Math.max(0,Math.min(.999,(e.clientX-r.left)/r.width))*v.duration}
 sk.addEventListener('pointerdown',e=>{drag=true;sk.setPointerCapture(e.pointerId);seek(e)});sk.addEventListener('pointermove',e=>{const r=sk.getBoundingClientRect(),u=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
  q('.sk b').style.left=u*100+'%';q('.sk b').textContent=fmt(u*(v&&v.duration||0));if(drag)seek(e)});
 sk.addEventListener('pointerup',()=>drag=false);
 q('.pp').onclick=()=>{if(!v)return;v.paused?(window.vplay?vplay(v):v.play()):v.pause()};
 q('.bk').onclick=()=>{if(v)v.currentTime=Math.max(0,v.currentTime-10)};q('.fw').onclick=()=>{if(v&&v.duration)v.currentTime=Math.min(v.duration-.05,v.currentTime+10)};
 q('.mu').onclick=()=>{if(v)v.muted=!v.muted};
 q('.fs').onclick=()=>{if(!v)return;if(document.fullscreenElement)document.exitFullscreen();else(v.requestFullscreen||v.webkitRequestFullscreen||(()=>{})).call(v)};
 addEventListener('pointermove',()=>lastMove=performance.now(),{passive:true});
 setInterval(()=>{const n=pick();if(n!==v){v=n;mk='';lastMove=performance.now()}
  if(!v){el.classList.remove('on');return}
  const r=v.getBoundingClientRect(),L=Math.max(0,r.left),R=Math.min(innerWidth,r.right),B=Math.min(innerHeight,r.bottom);
  el.classList.toggle('nar',R-L<290);Object.assign(el.style,{left:L+'px',width:(R-L)+'px',top:(B-el.offsetHeight)+'px'});
  const show=v.paused||drag||el.matches(':hover')||performance.now()-lastMove<2600;el.classList.toggle('on',show);
  const D=v.duration||0;q('.sk u').style.width=(D?v.currentTime/D*100:0)+'%';q('.t').textContent=fmt(v.currentTime);q('.d').textContent=fmt(D);
  q('.pp').textContent=v.paused?'▶':'❚❚';q('.mu').style.opacity=v.muted?.55:'';
  const m=v.dataset.marks||'';if(m!==mk&&D){mk=m;sk.querySelectorAll('i').forEach(x=>x.remove());m.split(',').filter(Boolean).forEach(t=>{const i=document.createElement('i');i.style.left=(+t/D*100)+'%';sk.appendChild(i)})}},120)})();
