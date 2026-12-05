// MAGNETAR · EN / عربي for the whole site (2026-12-05). Loaded in <head> before the page scripts.
// - The language lives in localStorage 'mg-lang' ('ar' | 'en'); ?lang=ar / ?lang=en sets it.
// - Layout stays as designed (the worlds keep their gestures); only the words change, set right-to-left in SA Hazm.
// - Plain text: exact-match dictionary D (text nodes, aria-label, placeholder). Text nodes are swapped in place,
//   so the page's own element references and listeners keep working.
// - Lines built from several elements (word-by-word headlines, "light → bold pull" lines): dictionary H, keyed by the
//   element's text with all spaces removed, value = Arabic innerHTML. Templates the page builds in JS go through
//   window.mgT(html) BEFORE they are inserted, so the page animates the Arabic spans, never stale ones.
// - Per page: a world may add words with mgAdd({D:{...},H:{...}}) before its own scripts run.
(function(){
  var q=/[?&]lang=(ar|en)\b/.exec(location.search),L='en';
  try{if(q)localStorage.setItem('mg-lang',q[1]);L=localStorage.getItem('mg-lang')||'en'}catch(_){if(q)L=q[1]}
  var AR=L==='ar',S=document.currentScript&&document.currentScript.src||'';
  var BASE=S?S.replace(/[^\/]*$/,''):'';
  window.MG_LANG=L;
  var D={
 // top bar + common
 'Work':'الشغل','Prices':'الأسعار','Start a project':'ابدأ مشروعك','▮▮ Sound':'▮▮ الصوت','Menu':'القائمة','‹ All worlds':'‹ كل العوالم',
 'Skip':'تخطَّ','go in':'ادخل','other worlds':'عوالم ثانية','Swipe ↑':'اسحب ↑','Swipe ← →':'اسحب ← →','Go in':'ادخل','Other worlds':'عوالم ثانية','Scroll ↓':'انزل ↓','Next ↓':'التالي ↓','‹ Back':'‹ رجوع','back':'رجوع','close':'إغلاق',
 // feed intro + lockup
 'Click · sound on':'اضغط · مع الصوت','TAKE THE TOUR':'خذ الجولة','1:30 · RECOMMENDED':'١:٣٠ · ننصحك فيها','EXPLORE ON YOUR OWN':'تجوّل بنفسك',
 'THE WORLDS':'العوالم','Just tell me what you do →':'قول لي وش تسوّون ←','Scroll ↓ tour · Esc worlds':'انزل ↓ للجولة · Esc للعوالم',
 'Hold me.':'اضغط مطوّل.','Keep holding.':'خلك ضاغط.','Almost.':'قرّبنا.','All in.':'يلا.',
 'Press and hold, or scroll down · the work comes in':'اضغط مطوّل أو انزل · الشغل يجيك','Touch and hold · the work comes in':'المس مطوّل · الشغل يجيك',
 'The worlds are made for a standing phone':'العوالم مصممة للجوال وهو واقف','Turn your phone upright':'وقّف جوالك',
 'The work · 144 films · 18 designs':'الشغل · ١٤٤ فيلم · ١٨ تصميم',
 // hub: worlds
 'AI Films':'أفلام AI','Real Shoots':'تصوير حقيقي','Ads':'إعلانات','Music Videos':'كليبات','Motion':'موشن','Graphic Design':'جرافيك ديزاين',
 'stories made with AI':'قصص مصنوعة بالـAI','shot & cut · testimonials':'تصوير ومونتاج · آراء العملاء','products · brands':'منتجات · براندات','songs · music videos':'أغاني · كليبات',
 'Films and series made with AI. Every shot is drawn in pencil first.':'أفلام ومسلسلات مصنوعة بالـAI. كل لقطة نرسمها بالقلم أول.',
 'Doctors, founders and clients on camera. Shot, cut and captioned under one roof.':'دكاترة ومؤسسين وعملاء قدّام الكاميرا. تصوير ومونتاج وكابشن تحت سقف واحد.',
 'One product, one idea, one ending you remember.':'منتج واحد، فكرة وحدة، ونهاية ما تنساها.',
 'National songs cut to the beat, made with AI from the first frame.':'أغاني وطنية على الإيقاع، مصنوعة بالـAI من أول فريم.',
 'Software explained in 40 seconds. Built in code, so every screen is the real product.':'نشرح السوفتوير في ٤٠ ثانية. مبني بالكود، فكل شاشة هي المنتج الحقيقي.',
 'Posts and carousels. One idea each, clear at a glance.':'بوستات وكاروسيل. كل واحد فكرة وحدة، واضحة من أول نظرة.',
 '58 films · 9 series':'٥٨ فيلم · ٩ مسلسلات','63 films':'٦٣ فيلم','18 ads':'١٨ إعلان','2 songs':'أغنيتين','3 films':'٣ أفلام','18 designs':'١٨ تصميم',
 // start a project
 '01 Package':'٠١ الباقة','02 Brief':'٠٢ البريف','03 Send':'٠٣ الإرسال',
 'Start a project · 01 of 03':'ابدأ مشروعك · ٠١ من ٠٣','Start a project · 02 of 03':'ابدأ مشروعك · ٠٢ من ٠٣','Start a project · 03 of 03':'ابدأ مشروعك · ٠٣ من ٠٣',
 'Most people start here':'أغلب الناس يبدون من هنا','Not sure yet? Tell us the idea.':'لسه محتار؟ قول لنا الفكرة.',
 "We'll suggest the right package and one fixed price.":'نقترح عليك الباقة المناسبة وسعر واحد ثابت.','Talk it through':'نتكلم فيها',
 'One video that does one job.':'فيديو واحد يسوّي شغلة وحدة.','A short film people watch to the end.':'فيلم قصير الناس تكمله للآخر.','A new video every week.':'فيديو جديد كل أسبوع.',
 'Up to 30 seconds':'حتى ٣٠ ثانية','One idea, written before anything is made':'فكرة وحدة، مكتوبة قبل أي تنفيذ','Motion, AI or a real shoot':'موشن أو AI أو تصوير حقيقي',
 'Sound made for this video':'صوت مصمم لهذا الفيديو','9:16 and 16:9':'9:16 و 16:9','Ready in about 7 days':'جاهز خلال ٧ أيام تقريباً',
 'Up to 90 seconds':'حتى ٩٠ ثانية','Script, then every shot drawn in pencil':'سكريبت، وبعدين كل لقطة مرسومة بالقلم','The same faces from shot to shot':'نفس الوجوه من لقطة للثانية',
 'Sound design and full mix':'ساوند ديزاين وميكس كامل','Ready in about 14 days':'جاهز خلال ١٤ يوم تقريباً',
 '4 videos a month':'٤ فيديوهات بالشهر','One plan, written with you':'خطة وحدة، نكتبها معك','One look across all four':'نفس الستايل في الأربعة',
 'Your slot held every week':'موعدك محجوز كل أسبوع','Three months to start':'نبدأ بـ ٣ شهور','First video within 7 days':'أول فيديو خلال ٧ أيام',
 'Most asked':'الأكثر طلباً','Starting from':'يبدأ من','per video':'للفيديو','per film':'للفيلم','per month':'بالشهر',
 'Sound designed, not just a track':'ساوند ديزاين، مو بس موسيقى','Two rounds of changes':'جولتين تعديل','You own the final files':'الملفات النهائية ملكك','Half to start, half on delivery':'نص بالبداية، ونص عند التسليم',
 'What is it for?':'وش نوعه؟','AI film':'فيلم AI','Real shoot':'تصوير حقيقي','Ad':'إعلان','Music video':'كليب','Graphic design':'جرافيك ديزاين','Not sure yet':'لسه مو متأكد',
 'How long?':'كم مدته؟','Under 30 sec':'أقل من ٣٠ ثانية','30 to 60 sec':'٣٠ إلى ٦٠ ثانية','1 to 3 min':'١ إلى ٣ دقايق','Not sure':'مو متأكد',
 'When?':'متى؟','This week':'هالأسبوع','This month':'هالشهر','Next month':'الشهر الجاي','No rush':'مو مستعجل',
 'pick any':'اختر اللي يناسبك','pick at least one':'اختر واحد على الأقل','Your brief':'البريف حقك','Copy brief':'انسخ البريف',
 'We reply within one working day with ideas and one fixed price. Your brief stays between us.':'نرد خلال يوم عمل واحد بأفكار وسعر واحد ثابت. البريف حقك يظل بيننا.',
 'Send on WhatsApp':'أرسل على واتساب','Email':'إيميل','Call us':'اتصل فينا','fastest reply · +20 101 563 5673':'أسرع رد · +20 101 563 5673',
 'talk it through ·':'نتكلم فيها ·','or pick a package ·':'أو اختر باقة ·','choose ·':'تنقّل ·','pick ·':'اختر ·','next ·':'التالي ·','to type ·':'للكتابة ·',
 // attributes
 'Chat on WhatsApp':'كلمنا واتساب','How to look around':'كيف تتجوّل','Next world':'العالم اللي بعده','Previous world':'العالم اللي قبله','Start':'ابدأ',
 'Your name':'اسمك','Brand or channel':'البراند أو القناة','One line about the video':'سطر واحد عن الفيديو'
  };
  var H={
 'Mostvideosgetscrolledpast.':'<span>أغلب</span><span>الفيديوهات</span><br><span>الناس</span><span><b class=pp style="font-weight:300;display:inline-block">تتعدّاها.</b></span>',
 'Videosthatpull.':'<span>فيديوهات</span><span><b>تشدّ.</b></span>',
 'AIFilms':'<b>أفلام</b> AI','RealShoots':'<b>تصوير</b> حقيقي','Ads':'<b>إعلانات</b>','MusicVideos':'<b>كليبات</b>','Motion':'<b>موشن</b>','GraphicDesign':'<b>جرافيك</b> ديزاين',
 'P:Videosthatpull.':'<i>فيديوهات</i> <b><i>تشدّ.</i></b>',
 'P:Onafeed,avideogetstwoseconds.Wemaketheonespeoplestopfor.':'<i>على الفيد، الفيديو له ثانيتين بس.</i><br><i>نسوّي الفيديو اللي <b>يوقّف الناس.</b></i>',
 'Onefixedprice,agreedfirst.':'سعر واحد ثابت، <b>نتفق عليه أول.</b>','Telluswhatyouneed.':'قول لنا <b>وش تحتاج.</b>','Senditinonego.':'أرسله <b>مرة وحدة.</b>'
  };
  window.mgAdd=function(o){var k;if(o.D)for(k in o.D)D[k]=o.D[k];if(o.H)for(k in o.H)H[k]=o.H[k]};
  var key=function(s){return s.replace(/\s+/g,'')};
  var ATTR=['aria-label','placeholder','title'];
  function run(root){
    if(!AR||!root)return;
    // 1) multi-element lines
    var els=root.querySelectorAll?root.querySelectorAll('*'):[];
    for(var i=0;i<els.length;i++){var e=els[i];if(!e.firstElementChild||/^(SCRIPT|STYLE|SVG|svg|CANVAS|VIDEO)$/.test(e.tagName))continue;
      var t=e.textContent;if(t.length>160)continue;var k=key(t),v=H[e.tagName+':'+k];if(v==null)v=H[k];if(v!=null&&e.innerHTML!==v){e.innerHTML=v;e.setAttribute('dir','rtl');e.classList.add('t-ar')}}
    // 2) text nodes
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,todo=[];
    while(n=w.nextNode()){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName))continue;var s=n.nodeValue.trim().replace(/\s+/g,' ');if(s&&D[s]!=null)todo.push(n)}
    todo.forEach(function(n){var s=n.nodeValue,tr=s.trim();n.nodeValue=s.replace(tr,D[tr.replace(/\s+/g,' ')]);var p=n.parentNode;if(p&&p.nodeType===1){p.setAttribute('dir','rtl');p.classList.add('t-ar')}});
    // 3) attributes
    ATTR.forEach(function(a){var l=root.querySelectorAll?root.querySelectorAll('['+a+']'):[];for(var j=0;j<l.length;j++){var x=l[j].getAttribute(a);if(D[x]!=null)l[j].setAttribute(a,D[x])}});
  }
  // translate an HTML string before the page inserts it
  window.mgT=function(html){if(!AR)return html;var t=document.createElement('template');t.innerHTML=html;run(t.content);var d=document.createElement('div');d.appendChild(t.content);return d.innerHTML};
  window.mgSetLang=function(l){try{localStorage.setItem('mg-lang',l)}catch(_){}
    var u=location.href.replace(/([?&])lang=(ar|en)&?/,'$1').replace(/[?&]$/,'');
    // the hub keeps its place (#hub skips the intro), worlds just reload
    // (desktop only: on a phone #hub opens an empty screen today, so the phone replays the short intro)
    if(/intro\.html|\/$|index\.html/.test(location.pathname)&&!/#/.test(u)&&matchMedia('(pointer:fine)').matches)u+='#hub';
    location.replace(u);if(/#/.test(u))setTimeout(function(){location.reload()},50)};
  var ff=document.createElement('style');ff.textContent='@font-face{font-family:"Hazm";font-style:normal;font-weight:300 700;font-display:swap;src:url('+BASE+'fonts/hazm-ar.woff2) format("woff2");unicode-range:U+0600-06FF,U+200C-200F}.mglang{cursor:pointer}';(document.head||document.documentElement).appendChild(ff);
  if(!AR)return;
  document.documentElement.lang='ar';document.documentElement.classList.add('mg-ar');
  var css='.t-ar,.t-ar *{font-family:Hazm,Outfit,system-ui,sans-serif!important;letter-spacing:0!important;text-transform:none!important;word-spacing:.22em}'
   +'input,textarea{font-family:Hazm,Outfit,system-ui,sans-serif}'
   // the Start a project panel is a form, not art: it reads right to left (the brief itself stays English for now)
   +'html.mg-ar #ci{direction:rtl}html.mg-ar #ci .bfo{direction:ltr;unicode-bidi:isolate;display:block;text-align:left}html.mg-ar #ci .sk{text-align:right}html.mg-ar #ci .sk .ar{margin-left:0;margin-right:auto}html.mg-ar #ci .sk .ar i{transform:scaleX(-1)}html.mg-ar #ci .ctop{direction:ltr}html.mg-ar #ci b>i.t-ar{margin-inline-start:.35em}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  try{var pl=document.createElement('link');pl.rel='preload';pl.as='font';pl.type='font/woff2';pl.crossOrigin='anonymous';pl.href=BASE+'fonts/hazm-ar.woff2';document.head.appendChild(pl)}catch(_){}
  var mo=new MutationObserver(function(rs){for(var i=0;i<rs.length;i++){var r=rs[i];
    if(r.type==='characterData'){var p=r.target.parentNode;if(p)run(p)}
    else for(var j=0;j<r.addedNodes.length;j++){var a=r.addedNodes[j];if(a.nodeType===1)run(a);else if(a.nodeType===3&&a.parentNode)run(a.parentNode)}}});
  mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  document.addEventListener('DOMContentLoaded',function(){run(document.body)});
})();
// the switch: one small "عربي / EN" item in the top bar (and in the intro lockup's corner), added by this file only
(function(){
  var AR=window.MG_LANG==='ar';
  function add(){
    var nav=document.querySelector('.top nav');if(!nav||nav.querySelector('.mglang'))return;
    var b=document.createElement('span');b.className='mglang';b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('data-noswipe','');
    b.textContent=AR?'EN':'عربي';b.setAttribute('lang',AR?'en':'ar');if(!AR){b.style.fontFamily='Hazm,Outfit,sans-serif';b.style.letterSpacing='0'}
    var go=function(e){e.stopPropagation();e.preventDefault();window.mgSetLang(AR?'en':'ar')};
    ['pointerdown','mousedown','touchstart'].forEach(function(k){b.addEventListener(k,function(e){e.stopPropagation()},{passive:true})});
    b.addEventListener('click',go);b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')go(e)});
    nav.insertBefore(b,nav.firstChild);
  }
  var tries=0;(function t(){add();if(!document.querySelector('.mglang')&&tries++<40)setTimeout(t,250)})();
})();
