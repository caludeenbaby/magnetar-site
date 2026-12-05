// MAGNETAR site entry (V40b, 2026-11-30: the dot rises .5 s later so the new work is seen first; the feed glides until it arrives)
// V40 (Youssef: "2 s is unclear; the dot rises the moment I scroll; no pause, it swallows everything at once; words fast; worlds fast"):
//  - opening line: "Most videos get scrolled past." (the answer is the slogan: Videos that pull.)
//  - the new work swaps in at once, the dot rises with the scroll, arrival = the swallow (no lurch, no wait), all gone in .5 s
//  - frames land right after the gulp on the logo's clacks, words in fast, out fast, the worlds burst in .55 s
// V39 (Youssef: "not smooth, no motion blur, the dot is not the centre, I want a black hole, no sound"):
//  - the wall is drawn on a canvas: real motion blur (shutter samples), the old ads cross-fade into our work inside the blur
//  - the race lands smooth (zero-jerk speed curve) on a slow drift; the drift slows to a stop as the dot rises ("grips the feed")
//  - the dot is a black hole at (CX,CY): while it rises it pulls the reels toward it (lean, squeeze, swirl, a dark lens);
//    on arrival it swallows the WHOLE wall at once, in a spiral, every card converging exactly on the dot; a thin ring
//    falls inward twice, the dot gains mass, gulps (kick + small shake), then the six frames land on the sonic logo's clacks
//  - sound: race / rise / suck (new, louder) + logo; sound needs a click or a key (browser rule, a scroll can't unlock it)
// Then: MAGNETAR + "Videos that pull." held to read, the dot drops to the worlds' dot (intro.html holds its burst with
// window.__holdBurst until handOver()).
// V46 (2026-12-03, his go: "add it to the site"): the lockup now holds and offers TAKE THE TOUR (recommended) / EXPLORE ON YOUR OWN.
//  Tour = intro.html's mgTour() opens tour.html in a layer inside the same click (sound + films unlock), the worlds stay held behind.
//  Explore / Esc / wheel or arrow up / Skip = the old ending (words out, the dot drops, the worlds burst). Wheel or arrow down / Enter = tour.
(function(){
if(location.hash)return;
const AT=new URLSearchParams(location.search).get('at');      // ?at=3.4 freezes one moment (for checking)
const css=`
#fi{position:fixed;inset:0;z-index:5000;color:#F4EEE6;font-family:Outfit,system-ui,sans-serif;overflow:hidden;touch-action:none}
#fi *{box-sizing:border-box;margin:0}
#fi .bg{position:absolute;inset:0;background:#2B0F08}
#fi canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
#fi canvas.wl{z-index:1}#fi canvas.mk{z-index:12}
#fi .veil{position:absolute;inset:0;z-index:2;background:radial-gradient(60% 55% at 50% 50%,rgba(23,8,5,.97),rgba(23,8,5,.8) 55%,rgba(23,8,5,.45));pointer-events:none}
#fi .tx{position:absolute;z-index:10;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;pointer-events:none;text-shadow:0 2px 28px rgba(23,8,5,.95)}
#fi .h{font-size:clamp(40px,6vw,100px);font-weight:300;letter-spacing:-.015em;line-height:1.06}
#fi .h span,#fi .lw span{display:inline-block;opacity:0;margin:0 .12em}
#fi .hint{margin-top:34px;display:inline-flex;align-items:center;gap:12px;font-size:12px;letter-spacing:.38em;text-transform:uppercase;font-weight:300;opacity:0}
#fi .hint i{width:16px;height:25px;border:1.3px solid currentColor;border-radius:9px;position:relative}
#fi .hint i:after{content:'';position:absolute;left:50%;top:5px;width:2px;height:5px;margin-left:-1px;border-radius:2px;background:#FF9F1C;animation:fiw 1.4s ease-in-out infinite}
@keyframes fiw{0%{transform:translateY(0);opacity:1}70%{transform:translateY(8px);opacity:0}100%{opacity:0}}
#fi .lw{position:absolute;z-index:14;left:0;right:0;text-align:center;pointer-events:none}
#fi .nm{font-size:clamp(15px,1.5vw,22px);letter-spacing:.5em;padding-left:.5em;font-weight:300;margin-bottom:clamp(14px,1.6vw,24px)}
#fi .sl{font-size:clamp(42px,5.6vw,90px);font-weight:300;letter-spacing:-.02em;line-height:1}#fi .sl b{font-weight:300;display:inline-block}
#fi .skip{position:absolute;right:30px;top:26px;z-index:30;font:500 10px Outfit,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#F4EEE6;background:rgba(23,8,5,.5);border:1px solid rgba(244,238,230,.35);border-radius:99px;padding:9px 15px;cursor:pointer;opacity:.7}
#fi .skip:hover{opacity:1}
#fi .ch{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;padding:0 16px;margin-top:clamp(22px,3.6vh,40px);opacity:0;transform:translateY(10px);visibility:hidden}
#fi .ch.on{visibility:visible;opacity:1;transform:none;transition:opacity .45s,transform .7s cubic-bezier(.2,.8,.2,1)}
#fi .ch button{pointer-events:auto;font:500 14px Outfit,system-ui,sans-serif;letter-spacing:.12em;padding:15px 28px 14px;border-radius:999px;border:0;cursor:pointer;display:inline-flex;flex-direction:column;align-items:center;gap:4px;transition:transform .12s,border-color .2s;outline:none;text-shadow:none}
#fi .ch.off button{pointer-events:none}
#fi .ch button i{font-style:normal;font-size:10px;letter-spacing:.24em;opacity:.75}
#fi .ch .p{background:#FF9F1C;color:#2B0F08}#fi .ch .g{background:rgba(23,8,5,.35);color:#F4EEE6;border:1px solid #6b3b28}
#fi .ch button:hover,#fi .ch button:focus-visible{transform:translateY(-2px)}#fi .ch .g:hover,#fi .ch .g:focus-visible{border-color:#FF9F1C}
#fi .ch .p:focus-visible{box-shadow:0 0 0 2px #170805,0 0 0 3.5px #FF9F1C}
#fi .ch .hire{flex-basis:100%;text-align:center;pointer-events:auto;font:300 9.5px Outfit,system-ui,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#F4EEE6;opacity:.6;text-decoration:none;padding:10px 0 4px;margin-top:4px}#fi .ch .hire:hover,#fi .ch .hire:focus-visible{opacity:1;color:#FF9F1C;outline:none}#fi .ch.off .hire{pointer-events:none} #fi .ch .k{flex-basis:100%;font-size:10px;letter-spacing:.3em;text-transform:uppercase;font-weight:300;opacity:.45;margin-top:8px}
@media(max-width:700px){#fi .ch{flex-direction:column;align-items:center;gap:10px}#fi .ch button{min-width:236px;font-size:13px;padding:14px 22px 13px}}`;
const stl=document.createElement('style');stl.textContent=css;document.head.appendChild(stl);
const R=document.createElement('div');R.id='fi';const FINE=matchMedia('(pointer:fine)').matches;
R.innerHTML=`<div class=bg></div><canvas class=wl></canvas><div class=veil></div>
<div class=tx><div class=h><span>Most</span><span>videos</span><span>get</span><br><span>scrolled</span><span><b class=pp style="font-weight:300;display:inline-block">past.</b></span></div><div class=hint><i></i>Click · sound on</div></div>
<canvas class=mk></canvas><div class=lw><div class=nm><span>MAGNETAR</span></div><div class=sl><span>Videos</span><span>that</span><span><b>pull.</b></span></div><div class=ch role=group aria-label="How to look around"><button class=p type=button>TAKE THE TOUR<i>1:30 · RECOMMENDED</i></button><button class=g type=button>EXPLORE ON YOUR OWN<i>THE WORLDS</i></button><a class=hire href="hire.html">Just tell me what you do →</a>${FINE?'<div class=k>Scroll ↓ tour · Esc worlds</div>':''}</div></div>
<button class=skip>Skip</button>`;
document.body.appendChild(R);
const q=s=>R.querySelector(s),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=t=>1-Math.pow(1-t,3),ei=t=>t*t*t,eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const ss=x=>(x=cl(x),x*x*(3-2*x)),ssI=x=>x*x*x-x*x*x*x/2;          // smoothstep and its integral (0..x)
const cssv=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)||getComputedStyle(document.body).getPropertyValue(n));
const W=innerWidth,H=innerHeight,DPR=Math.min(2,devicePixelRatio||1),TD=Math.min(1.5,DPR),PX=cssv('--px')||W/2,PY=cssv('--py')||H*.63;
let S=Math.max(1.6,Math.min(3.6,H*.36/88)),CY=H*.43;const CX=W/2;
{const gl=Math.max(22,H*.035),over=CY+44*S+gl+q('.lw').offsetHeight-(H-16);   // V46: room for the tour choice under the slogan: lift the mark, shrink it only if lifting is not enough
 if(over>0&&!AT&&typeof window.mgTour==='function'){const up=Math.min(over,Math.max(0,CY-44*S-20));CY-=up;if(over>up){S=Math.max(1.2,S-(over-up)/88);CY=20+44*S}}}     // the big mark: ~36% of the screen; (CX,CY) = the dot = the centre of every pull
const TAU=Math.PI*2,D2R=Math.PI/180;
const snd=(n,o)=>{try{window.sfx&&sfx(n,o)}catch(_){}};
const rnd=AT?(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})():Math.random;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// ---------- the wall: geometry ----------
const C=W<700?3:Math.max(5,Math.round(W/215)),GAP=W<700?10:16,CW=(W-(C+1)*GAP)/C,CH=CW*16/9,ROWS=Math.ceil(H/(CH+GAP))+2,LOOP=ROWS*(CH+GAP),RAD=10;
const ADS=['50% OFF','NEW!','SALE','WE ARE #1','BIG DEAL','OPENING','LAST DAY','FREE GIFT','HURRY','BEST PRICE','TOP 10','DON’T MISS'];
const TONE=['#55504b','#5d5852','#4b4743','#625c56','#57524d','#4f4a45','#5a554f','#605a54'];
// our work, mixed on purpose: cartoon, AI films, ads, software/motion, music, real shoots, design
const STILL=shuf(['kooka.webp','ai1.webp','cm1.webp','mo1.webp','mus1.webp','pg1.webp','real1.webp','mw1.webp','g/p01_1.webp','a/08_p.webp','c/x122.webp','r/05.webp',
 'ai2.webp','mo2.webp','cm2.webp','mus2.webp','pg2.webp','real2.webp','mw2.webp','g/p03_1.webp','a/13_p.webp','c/x126.webp','r/02.webp','ai3.webp','cm3.webp','mus3.webp',
 'pg3.webp','real3.webp','mw3.webp','g/p05_1.webp','a/22_p.webp','c/x128.webp','r/04.webp','g/p07_1.webp','a/10_p.webp','c/x131.webp','r/03.webp','g/c01_1.webp',
 'g/p09_1.webp','a/24_p.webp','c/x139.webp','g/p11_1.webp','a/20_p.webp','c/x124.webp','r/01.webp','g/c03_1.webp','a/15_p.webp','c/x133.webp']);
const MOV=shuf(['ai','cm','mo','mus','mw','real'].map(k=>k+(rnd()<.5?1:2)).concat(rnd()<.5?'ai':'mo').map((n,i)=>i===6?n+(rnd()<.5?1:2):n)).filter((n,i,a)=>a.indexOf(n)===i);
for(let i=STILL.length-1;i>=0;i--)if(MOV.includes(STILL[i].replace('.webp','')))STILL.splice(i,1);
// ---------- textures (drawn once, rounded, at most 1.5x) ----------
const mkT=()=>{const c=document.createElement('canvas');c.width=Math.round(CW*TD);c.height=Math.round(CH*TD);const x=c.getContext('2d');x.scale(TD,TD);
 x.beginPath();x.roundRect(0,0,CW,CH,RAD);x.clip();return [c,x]};
const cover=(x,img,iw,ih)=>{const s=Math.max(CW/iw,CH/ih),w=iw*s,h=ih*s;x.drawImage(img,(CW-w)/2,(CH-h)/2,w,h)};
function adTex(c,r){const [cv,x]=mkT(),gr=x.createLinearGradient(0,0,0,CH);gr.addColorStop(0,TONE[(c+r*2)%TONE.length]);gr.addColorStop(1,'#3b3734');x.fillStyle=gr;x.fillRect(0,0,CW,CH);
 x.fillStyle='#e8e4df';x.font=`900 ${CW*.13}px Arial,Helvetica,sans-serif`;x.textAlign='center';x.textBaseline='top';x.fillText(ADS[(c*5+r*3)%ADS.length],CW/2,CH*.14,CW*.92);
 const pw=CW*.44,px=CW/2-pw/2,py=CH*.43-pw/2,g2=x.createLinearGradient(px,py,px+pw*.34,py+pw);g2.addColorStop(0,'#8f8983');g2.addColorStop(1,'#66615c');
 x.fillStyle=g2;x.beginPath();x.roundRect(px,py,pw,pw,10);x.fill();
 x.fillStyle='#a39d96';x.beginPath();x.roundRect(CW*.2,CH*.69,CW*.6,CH*.09,CH*.045);x.fill();
 x.fillStyle='rgba(230,226,220,.5)';x.beginPath();x.roundRect(CW*.07,CH*.91,CW*.63,CH*.03,3);x.fill();return cv}
function imgTex(src){const o={c:null};const im=new Image();im.decoding='async';
 im.onload=()=>{const [cv,x]=mkT();x.fillStyle='#170805';x.fillRect(0,0,CW,CH);cover(x,im,im.naturalWidth,im.naturalHeight);o.c=cv};im.src='media/'+src;return o}
function vidTex(n){const o=imgTex(n+'.webp'),v=document.createElement('video');v.muted=true;v.playsInline=true;v.loop=true;v.preload='auto';v.src=`media/h/${n}.mp4`;
 const [cv,x]=mkT();x.fillStyle='#170805';o.v=v;o.vc=cv;o.vx=x;
 o.nf=0;if(v.requestVideoFrameCallback){const cb=()=>{o.rv=1;if(o.nf>=0)o.nf=1;v.requestVideoFrameCallback(cb)};v.requestVideoFrameCallback(cb)}else o.nf=-1;return o}
// V47 speed: a film is redrawn only when it has a new frame (24-30 a second, not on every 60-120 Hz screen frame); no frame callback
// within .3 s of playing (old browsers, off-page video) = redraw every frame as before
const vidUpd=o=>{const v=o.v;if(v.readyState<2||!v.videoWidth)return;
 if(!o.rv&&o.nf>=0){const n=performance.now();o.w0=o.w0||n;if(n-o.w0>300)o.nf=-1}
 if(o.live&&!o.nf)return;if(o.nf>0)o.nf=0;o.vx.fillRect(0,0,CW,CH);cover(o.vx,v,v.videoWidth,v.videoHeight);o.live=1};
const texOf=o=>o.live?o.vc:o.c;
const cards=[];let k=0;
for(let c=0;c<C;c++)for(let r=0;r<ROWS;r++)cards.push({c,r,ad:adTex(c,r),our:imgTex(STILL[k++%STILL.length]),j:rnd()});
const VIDS=MOV.map(vidTex);
// ---------- the feed's motion: a flick (fast in, long smooth landing), then a slow drift that the dot stops ----------
const T_STOP=1.25,TA=.24,VR=W<700?2300:3400,T_SWAP=.22,SH=.03;
const SPIN=1.15,DUR=.44,TG=.5,SHC=.028,CK=.055,FD=.3,L0=TG+.08;   // spiral turn, fall time, the gulp, clack spacing, frame flight, first landing (s after T_S)
const T_RISE=.5,RISE=.8,T_S=T_RISE+RISE,T_NM=T_S+L0+.15,T_SL=T_NM+.12,T_OUT=T_S+2.25,T_DROP=T_OUT+.15,DROP=.5,T_GO=T_DROP+DROP;
const RT=(()=>{const n=Math.ceil(T_STOP*1000),a=new Float32Array(n+1);let s=0;
 for(let i=1;i<=n;i++){const t=(i-.5)/1000,v=VR*ss(t/TA)*(1-ss((t-TA)/(T_STOP-TA)));s+=v/1000;a[i]=s}return a})();
const race=t=>{if(t<=0)return 0;const f=Math.min(t,T_STOP)*1000,i=Math.floor(f),u=f-i;return i>=RT.length-1?RT[RT.length-1]:RT[i]+(RT[i+1]-RT[i])*u};
let sIdle=0;
const MUL=c=>c%2?.86:1,COFF=c=>(c*.37%1)*(CH+GAP),base=o=>o.r*(CH+GAP)+COFF(o.c);
const yOf=(o,s)=>((base(o)-s*MUL(o.c))%LOOP+LOOP)%LOOP-(CH+GAP);   // top of the card
// the seven cards nearest the middle while the feed drifts get a playing film
function assign(){const s=sIdle+race(T_S);cards.forEach(o=>o.vid=null);
 cards.map(o=>({o,d:Math.abs(yOf(o,s)+CH/2-H*.45)+Math.abs(GAP+o.c*(CW+GAP)+CW/2-CX)*.6})).sort((a,b)=>a.d-b.d).slice(0,VIDS.length).forEach((e,i)=>{e.o.vid=VIDS[i]})}
// ---------- the black hole (centre = the dot) ----------
const maxD=Math.hypot(W/2,H*.6),RMAX=Math.hypot(Math.max(CX,W-CX),Math.max(CY,H-CY));
const dotY=t=>H+40+(CY-H-40)*eio(cl((t-T_RISE)/RISE));
const force=t=>ss((t-T_RISE)/(RISE*.92));      // how hard the dot pulls, 0..1
// a card's place in the dot's field: pulled in, squeezed, stretched toward it, a little swirl
function field(cx,cy,F,px,py){const vx=cx-px,vy=cy-py,d=Math.hypot(vx,vy)||1,ex=Math.exp(-d/380),sw=F*.1*Math.exp(-d/560);
 return{r:d-Math.min(d*.5,F*(74*ex+.06*d)),th:Math.atan2(vy,vx)+sw,s:1-.13*F*ex,k:.3*F*ex,rot:sw*1.4}}
// ---------- canvases ----------
const wc=q('.wl'),mc=q('.mk');const WD=TD;wc.width=W*WD;wc.height=H*WD;mc.width=W*DPR;mc.height=H*DPR;
const w=wc.getContext('2d'),g=mc.getContext('2d');q('.lw').style.top=(CY+44*S+Math.max(22,H*.035))+'px';
// draw a card texture centred at (x,y): scale s, rotation rot, stretched by k along angle phi
function put(w,tex,x,y,s,rot,k,phi,a){if(!tex||a<=.003||s<=.004)return;w.globalAlpha=Math.min(1,a);
 if(k>.002){const c=Math.cos(phi),sn=Math.sin(phi),A=1+k,B=1/(1+.55*k),ps=rot-phi,cp=Math.cos(ps),sp=Math.sin(ps);
  const m00=(c*A*cp-sn*B*sp)*s,m01=(-c*A*sp-sn*B*cp)*s,m10=(sn*A*cp+c*B*sp)*s,m11=(-sn*A*sp+c*B*cp)*s;
  w.setTransform(WD*m00,WD*m10,WD*m01,WD*m11,WD*x,WD*y)}
 else{const c=Math.cos(rot)*s,sn=Math.sin(rot)*s;w.setTransform(WD*c,WD*sn,-WD*sn,WD*c,WD*x,WD*y)}
 w.drawImage(tex,-CW/2,-CH/2,CW,CH)}
// ---------- the mark (the six frames of the FEED sting) ----------
const lerp=(a,b,u)=>a+(b-a)*u,eIn=(x,k=3)=>Math.pow(cl(x),k);
const rec=d=>d<0?0:Math.exp(-11*d)*Math.sin(24*d),bump=d=>d<0?0:(1-Math.exp(-70*d))*Math.exp(-9*d);
const hOf=L=>88*Math.pow(.71,L),swOf=L=>3.4*Math.pow(.887,Math.max(L,0));
const P=[[40,70,24],[-30,-74,22],[34,56,30],[-31,38,-26],[22,-33,34],[-13,-19,-40]];
function rr(h,rot,sw,a,x,y){if(a<=0||h<.8)return;const ww=h*.5625;g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=a;g.strokeStyle='#F4EEE6';g.lineWidth=sw;
 g.beginPath();g.roundRect(-ww/2,-h/2,ww,h,Math.min(h*.1,ww/2));g.stroke();g.restore()}
const STR=Array.from({length:44},()=>({a:rnd()*TAU,p:rnd(),l:rnd()}));
const fired={};const once=(k,f)=>{if(!fired[k]&&!AT){fired[k]=1;f()}};
let started=false,done=false,handed=false;
let pick=0,held=0,chT=0;                                          // V46 choice: pick 1 = tour, 2 = the worlds
const T_CH=T_SL+.55,T_HOLD=T_SL+1.05,FW=window.wFlow?wFlow():null,CHO=()=>!AT&&typeof window.mgTour==='function';
// ---------- one frame ----------
function draw(t){
 const ts=t-T_S,F=force(t),py=dotY(t);
 // sound on the picture's clock (sound needs a click/key first: browser rule)
 if(t>=0)once('race',()=>snd('race',{vol:1}));
 if(t>=T_S+L0-1.231)once('logo',()=>snd('logo',{vol:2}));         // its first clack (1.231 s in) lands on the first frame
 if(t>=T_S+TG-.67)once('suck',()=>snd('suck',{vol:1}));            // its peak (.67 s in) lands on the gulp
 q('.tx').style.opacity=1-cl(t/.3);q('.veil').style.opacity=t<0?1:1-cl((t+.1)/.4);
 // --- the wall ---
 w.setTransform(1,0,0,1,0,0);w.clearRect(0,0,wc.width,wc.height);
 if(ts<TG+.05){
  if(started&&t>T_SWAP-.3)VIDS.forEach(o=>{if(!o.gone)vidUpd(o)});
  const sNow=sIdle+race(t),late=[];
  for(const o of cards){
   const m=t<0?0:ss((t-(T_SWAP-.16+o.j*.16))/.26),our=texOf(o.vid||o.our),ad=o.ad,y0=yOf(o,sNow),x0=GAP+o.c*(CW+GAP)+CW/2,mu=MUL(o.c);
   const cx=x0,cy=y0+CH/2,f=field(cx,cy,F,CX,py),d0=Math.hypot(cx-CX,cy-CY),a0=.06*cl(d0/maxD),u=(ts-a0)/DUR;
   if(u>0){late.push({o,f,a0,our,r:f.r});continue}
   // feed: motion blur = average of the card over the shutter (additive with 1/N weights = exact for cards that don't overlap)
   const yPrev=y0+(race(t)-race(t-SH))*mu,dy=Math.abs(y0-yPrev),N=t<=0?1:Math.max(1,Math.min(14,Math.ceil(dy/6)));
   if(cy+CH*.6<-dy||cy-CH*.6>H+dy)continue;
   const px=CX+f.r*Math.cos(f.th),pyy=py+f.r*Math.sin(f.th);
   if(N===1){w.globalCompositeOperation='source-over';if(m<1)put(w,ad,px,pyy,f.s,f.rot,f.k,f.th,1);if(m>0)put(w,our,px,pyy,f.s,f.rot,f.k,f.th,m)}
   else{w.globalCompositeOperation='lighter';
    for(let i=0;i<N;i++){const sy=(y0-yPrev)*i/(N-1)*-1;   // sample i sits back along the path
     if(m<1)put(w,ad,px,pyy+sy,f.s,f.rot,f.k,f.th,(1-m)/N);if(m>0)put(w,our,px,pyy+sy,f.s,f.rot,f.k,f.th,m/N)}}}
  // the fall: every card spirals into the dot at once (far ones first in paint order), motion blur
  w.globalCompositeOperation='source-over';
  late.sort((a,b)=>b.r-a.r);
  for(const L of late){const {o,f,a0,our}=L;
   const pose=tt=>{const u=cl((tt-a0)/DUR),e=u*(.3+.7*u),r=f.r*(1-e),tw=SPIN*Math.pow(e,1.5),th=f.th+tw;
    return{x:CX+r*Math.cos(th),y:CY+r*Math.sin(th),s:f.s*Math.pow(1-e,.85),rot:f.rot+tw*.9,k:f.k+1.9*e*(1-e),th,a:1-ss((e-.86)/.14),u}};
   const p0=pose(ts);
   if(p0.u>=1){if(o.vid&&!o.vid.gone){o.vid.gone=1;o.vid.v.pause()}continue}
   const p1=pose(ts-SHC),N=Math.max(1,Math.min(16,Math.ceil(Math.hypot(p0.x-p1.x,p0.y-p1.y,(p0.s-p1.s)*CH)/6)));
   const ext=Math.hypot(CW,CH)*.5*Math.max(p0.s,p1.s)*(1+Math.max(p0.k,p1.k));
   if(Math.max(p0.x,p1.x)+ext<0||Math.min(p0.x,p1.x)-ext>W||Math.max(p0.y,p1.y)+ext<0||Math.min(p0.y,p1.y)-ext>H)continue;
   // blur: N samples oldest→newest, each at alpha α so a pixel under all of them is ~97% covered and the trail fades smoothly
   const al=N===1?1:1-Math.pow(.03,1/N);w.globalCompositeOperation='source-over';
   for(let i=N-1;i>=0;i--){const p=i?pose(ts-SHC*i/(N-1)):p0;put(w,our,p.x,p.y,p.s,p.rot,p.k,p.th,p.a*al)}}
 }
 w.setTransform(WD,0,0,WD,0,0);w.globalCompositeOperation='source-over';
 if(t<.35){w.globalAlpha=.5*(1-(t<0?0:cl(t/.35)));w.fillStyle='#170805';w.fillRect(0,0,W,H)}
 // the dark lens: light around the dot is eaten
 let Ls=F;if(ts>0)Ls=(1+.5*ss(ts/.4))*(1-ss((ts-TG)/.25));
 if(Ls>.01){const RL=Math.min(W,H)*(.13+.22*Math.min(Ls,1.5)),a=Math.min(1,Ls),lg=w.createRadialGradient(CX,py,0,CX,py,RL);
  lg.addColorStop(0,`rgba(23,8,5,${.96*a})`);lg.addColorStop(.18,`rgba(23,8,5,${.9*a})`);lg.addColorStop(.5,`rgba(23,8,5,${.55*a})`);lg.addColorStop(1,'rgba(23,8,5,0)');w.globalAlpha=1;w.fillStyle=lg;w.fillRect(CX-RL,py-RL,RL*2,RL*2)}
 // pull waves: thin rings that fall INTO the dot (never out of it)
 const ring=(st,du,R0)=>{const u=(ts-st)/du;if(u<=0||u>=1)return;const r=R0*(1-Math.pow(u,2.2));w.globalAlpha=.5*Math.pow(Math.sin(Math.PI*u),.7);
  w.lineWidth=1.2;w.strokeStyle='#F4EEE6';w.beginPath();w.arc(CX,CY,r,0,TAU);w.stroke()};
 ring(0,.45,RMAX);ring(TG-.36,.36,RMAX*.8);
 // the space itself flows in: thin streaks falling toward the dot while it eats
 const env=ss((ts+.05)/.12)*(1-ss((ts-.38)/.12));
 if(env>0){w.lineWidth=1;w.strokeStyle='#F4EEE6';for(const s of STR){const f=(ts*2+s.p+1)%1,r=RMAX*Math.pow(1-f,1.7),len=(20+90*s.l)*(r/RMAX)+6;if(r<16)continue;
  const c=Math.cos(s.a),sn=Math.sin(s.a);w.globalAlpha=.2*env*Math.min(1,r/140);w.beginPath();w.moveTo(CX+c*r,CY+sn*r);w.lineTo(CX+c*(r+len),CY+sn*(r+len));w.stroke()}}
 w.globalAlpha=1;
 // --- the dot + the big mark, then the dot drops to the worlds' dot ---
 g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);
 const dr=eio(cl((t-T_DROP)/DROP)),shk=ts>TG?Math.exp(-9*(ts-TG)):0,sx=3.2*shk*Math.sin(55*(ts-TG)),sy=2.2*shk*Math.sin(47*(ts-TG)+1);
 const dx=CX+(PX-CX)*dr+sx,dy=py+(PY-CY)*dr+sy,sc=S+(1-S)*dr;   // the dot ends at its hub size
 g.setTransform(DPR*sc,0,0,DPR*sc,DPR*dx,DPR*dy);
 const out=cl((t-T_OUT)/.25),kk=1-eIn(out,2.4);let kick=1.4*bump(ts-TG);
 for(let i=5;i>=0;i--){const t0=L0-FD+(5-i)*CK,d=FD,x=(ts-t0)/d;if(x<=0)continue;const u=eIn(x,3),[x0,y0,r0]=P[i],n=Math.hypot(x0,y0),land=t0+d;kick+=bump(ts-land);
  rr(hOf(i)*(1-.05*rec(ts-land))*kk,lerp(r0,13*i,eIn(x,2))*D2R,swOf(i)*Math.max(kk,.3),kk>.02?cl(x*4):0,x0/n*165*(1-u),y0/n*165*(1-u))}
 const mass=1+.75*ss(ts/TG)*(1-eo(cl((ts-TG)/.35)));
 const r=t<T_RISE?0:2.9*mass*(1+.25*Math.min(kick,1.8))*(1+.35*Math.sin(Math.PI*cl((out-.8)/.2)));
 // the event horizon: a thin ring around the dot while it pulls; it falls into the dot on the gulp
 const hz=F*(1-ss((ts-(TG-.12))/.12));
 if(hz>.01&&dr===0){g.globalAlpha=.42*hz;g.strokeStyle='#F4EEE6';g.lineWidth=1.1/sc;g.beginPath();g.arc(0,0,2.9*mass*(1+1.7*(1-ss((ts-(TG-.12))/.12))),0,TAU);g.stroke()}
 g.globalAlpha=1;g.fillStyle='#FF9F1C';g.beginPath();g.arc(0,0,r*((1-dr)+dr*6/2.9),0,TAU);g.fill();   // lands at the hub dot's 12 px
 // the words, big, held to read
 const wd=(el,st,stg)=>[...el.children].forEach((s,i)=>{const u=eo(cl((t-st-i*stg)/.35));s.style.opacity=u;s.style.transform=`translateY(${(1-u)*18}px)`;s.style.filter=`blur(${(1-u)*7}px)`});
 wd(q('.nm'),T_NM,0);wd(q('.sl'),T_SL,.08);
 const pk=eio(cl((t-T_SL-.3)/.45)),b=q('.sl b');b.style.fontWeight=300+400*pk|0;b.style.color=`rgb(${244+11*pk|0},${238-79*pk|0},${230-202*pk|0})`;b.style.transform=`scale(${1+.06*Math.sin(Math.PI*pk)})`;
 q('.lw').style.opacity=1-eo(cl((t-T_OUT)/.2));
 window.__fiT=t;if(t>=T_GO-.2)window.__fiHubPrep=1;
 if(t>=T_GO)handOver()}
function idle(){if(started||done)return;const a=(performance.now()-born)/1000;sIdle=a*24;draw(-1);
 [...q('.h').querySelectorAll('span')].forEach((s,i)=>{const u=eo(cl((a-.3-i*.1)/.5));s.style.opacity=u;s.style.transform=`translateY(${(1-u)*18}px)`;s.style.filter=`blur(${(1-u)*6}px)`});
 const pk=eio(cl((a-1.2)/.55)),pp=q('.pp');pp.style.fontWeight=300+400*pk|0;pp.style.color=`rgb(${244+11*pk|0},${238-79*pk|0},${230-202*pk|0})`;pp.style.transform=`scale(${1+.06*Math.sin(Math.PI*pk)})`;
 q('.hint').style.opacity=a>1.6?.85:0;requestAnimationFrame(idle)}
let born=performance.now(),t0=0,lastF=0;window.__fiLong=0;window.__fiN=0;
function frame(){if(done)return;const n=performance.now();if(lastF){window.__fiN++;if(n-lastF>26)window.__fiLong++}lastF=n;let t=(n-t0)/1000;
 if(!pick&&CHO()){if(t>=T_CH&&!chT)showCh(n);if(t>=T_HOLD){if(held){requestAnimationFrame(frame);return}held=1;t=T_HOLD;setTimeout(holdPrep,50)}}   // the lockup holds still until a pick
 draw(t);if(!done)requestAnimationFrame(frame)}
const CHB=q('.ch'),bT=CHB.children[0],bO=CHB.children[1];
const hubMedia=()=>{try{window.mgHubMedia&&mgHubMedia()}catch(_){}};
// V47 the tour layer and then the hub's media load once the lockup has frozen (nothing animates then), not while it still settles
function holdPrep(){if(pick||done)return;try{window.mgTourPrep&&mgTourPrep()}catch(_){}setTimeout(()=>{if(!pick)hubMedia()},400)}
function showCh(n){chT=n;CHB.classList.add('on');q('.skip').style.display='none';
 if(FINE)setTimeout(()=>{if(!pick&&!done)bT.focus({preventScroll:true})},60)}
function pickTour(){if(pick||done)return;let ok=false;try{ok=!!window.mgTour()}catch(_){}if(!ok){pickOut();return}
 pick=1;done=true;VIDS.forEach(o=>o.v.pause());R.style.transition='opacity .35s';R.style.opacity=0;R.style.pointerEvents='none';setTimeout(()=>R.remove(),420)}   // the worlds stay held (tour.html hands back)
function pickOut(){if(pick||done)return;pick=2;try{window.mgTourDrop&&mgTourDrop()}catch(_){}hubMedia();CHB.classList.add('off');try{document.activeElement&&document.activeElement.blur()}catch(_){}
 t0=performance.now()-T_OUT*1000;held=0}                         // straight to the old ending: words out, the dot drops, the worlds burst
bT.addEventListener('click',e=>{e.stopPropagation();pickTour()});bO.addEventListener('click',e=>{e.stopPropagation();pickOut()});
function start(){if(started||done)return;started=true;assign();VIDS.forEach(o=>{o.v.play().catch(()=>{})});t0=performance.now();requestAnimationFrame(frame)}
function handOver(){if(handed)return;handed=true;window.__fiHubPrep=1;window.__holdBurst=false;hubMedia();snd('out',{vol:1.6});requestAnimationFrame(()=>end(0))}
function end(fade=.25){if(done)return;done=true;window.__holdBurst=false;window.__fiHubPrep=1;hubMedia();VIDS.forEach(o=>o.v.pause());
 if(fade){R.style.transition=`opacity ${fade}s`;R.style.opacity=0;R.style.pointerEvents='none';setTimeout(()=>R.remove(),fade*1000+50)}else R.remove()}
// while it plays it owns the input: the first scroll / click starts it (a click or a key also unlocks the sound); Esc / Skip go to the worlds
const mine=e=>e.target&&e.target.closest&&e.target.closest('.mgwa,#fi .hire');   // 2026-12-05 the WhatsApp button and "Just tell me what you do" keep their own taps
const own=e=>{if(done)return;e.stopImmediatePropagation();if(e.cancelable&&e.type!=='keydown')e.preventDefault()};
const ask=()=>chT&&!pick&&!done;
addEventListener('touchmove',e=>{if(mine(e))return;own(e);start()},{capture:true,passive:false});
addEventListener('wheel',e=>{if(done)return;own(e);start();if(!FW)return;const dy=e.deltaY*(e.deltaMode?40:1),w=FW(dy,e.timeStamp||performance.now());
 if(ask()&&dy&&w.fresh)dy>0?pickTour():pickOut()},{capture:true,passive:false});   // a NEW flick picks; the tail of the one that started it does not
addEventListener('keydown',e=>{if(done)return;if((e.key==='Enter'||e.key===' ')&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.mgwa,#fi .hire'))return;own(e);const k=e.key;
 if(ask()){const a=document.activeElement;
  if(k==='Tab'||k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();(a===bT?bO:bT).focus({preventScroll:true})}
  else if(k==='Enter'||k===' '){e.preventDefault();a===bO?pickOut():pickTour()}
  else if(k==='ArrowDown'||k==='PageDown')pickTour();
  else if(k==='Escape'||k==='ArrowUp'||k==='PageUp')pickOut();
  return}
 if(k==='Escape')end();else start()},true);
addEventListener('pointerdown',e=>{if(done||mine(e))return;if(e.target.closest('#fi .skip')){e.stopImmediatePropagation();end();return}
 if(ask()&&e.target.closest('#fi .ch button')){e.stopImmediatePropagation();return}   // the button's own click picks (a tap unlocks sound only on lift)
 own(e);start()},true);
let tY=null;addEventListener('touchstart',e=>{tY=ask()?e.touches[0].clientY:null},{capture:true,passive:true});
addEventListener('touchend',e=>{if(!ask()||tY==null||mine(e))return;const d=tY-e.changedTouches[0].clientY;tY=null;if(Math.abs(d)>50)d>0?pickTour():pickOut()},{capture:true});   // swipe up = tour, down = the worlds
if(AT){sIdle=200;started=true;assign();window.__fiDraw=(t)=>{draw(t);return createImageBitmap(wc)};const go=()=>{draw(+AT);if(+AT<0){q('.hint').style.opacity=.8;const pp=q('.pp');pp.style.fontWeight=700;pp.style.color='#FF9F1C';[...q('.h').querySelectorAll('span')].forEach(s=>s.style.opacity=1)}};
 setTimeout(go,500);setTimeout(go,1800);setTimeout(go,3500)}
else{requestAnimationFrame(idle);setTimeout(start,2500)}   // no scroll in 2.5 s = he scrolled (V47: was 5 s)
})();
