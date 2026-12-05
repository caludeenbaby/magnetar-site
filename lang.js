// MAGNETAR · EN / عربي for the whole site (2026-12-05). Loaded in <head> before the page scripts.
// - The language lives in localStorage 'mg-lang' ('ar' | 'en'); ?lang=ar / ?lang=en sets it. Default English.
// - The عربي / EN switch flips the page in place (no reload, you stay where you are); every swap is recorded so EN restores
//   the original. Other open pages of the site (the tour layer) follow through the storage event.
// - D = exact text, P = patterns (counts, times, titles), H = whole lines by space-less text ('.class:' / 'TAG:' keys win).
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
 'Your name':'اسمك','Brand or channel':'البراند أو القناة','One line about the video':'سطر واحد عن الفيديو',
 // ---- worlds + tour (2026-12-05) ----
 // shared bits
 'Let’s make yours':'نسوّي لك واحد','Want one like this?':'تبي واحد زيه؟','START A PROJECT':'ابدأ مشروعك','Start a project →':'ابدأ مشروعك ←','Start a project ·':'ابدأ مشروعك ·',
 'All worlds':'كل العوالم','all the worlds':'كل العوالم','all worlds':'كل العوالم','All the worlds':'كل العوالم','Next world ·':'العالم اللي بعده ·',
 'Keep scrolling':'كمّل','Keep scrolling · next world':'كمّل · العالم اللي بعده','Keep scrolling · the end':'كمّل · النهاية','Keep flipping':'كمّل تقليب','Keep flipping · next world':'كمّل تقليب · العالم اللي بعده','Keep scrolling ↓':'كمّل ↓',
 'Scroll ↑':'اطلع ↑','scroll ↑':'اطلع ↑','Scroll down':'انزل','Scroll up':'اطلع','Scroll':'مرّر','Click':'اضغط','click':'اضغط','Tap':'اضغط','tap':'اضغط','Drag':'اسحب','drag':'اسحب','Point':'أشّر','Space':'المسافة',
 'Swipe ↓':'اسحب ↓','swipe ↑':'اسحب ↑','swipe ↓':'اسحب ↓','swipe ← →':'اسحب ← →','swipe down':'اسحب لتحت','Swipe ↑ ↓':'اسحب ↑ ↓','Scroll ↓ ↑':'انزل ↓ ↑','Scroll ↓ / →':'انزل ↓ / →',
 'browse':'تنقّل','browse ·':'تنقّل ·','episodes':'الحلقات','episode':'الحلقة','all work':'كل الشغل','next film':'الفيلم اللي بعده','stay':'خلك هنا',
 // player + rail
 'Back 10 seconds':'رجوع ١٠ ثواني','Forward 10 seconds':'قدّام ١٠ ثواني','Full screen':'ملء الشاشة','Play / pause':'تشغيل / إيقاف','Play or pause':'تشغيل أو إيقاف','Next':'التالي','Previous':'السابق','Sound':'الصوت','Back to the shelf':'رجوع للرف',
 'All films':'كل الأفلام','Film':'الفيلم','Shots':'اللقطات','Pencil':'القلم','All work':'كل الشغل','Edit':'المونتاج','Cuts':'الكتات','Feed':'الفيد','Shelf':'الرف','Playing':'يشتغل','Board':'البورد',
 // ai
 'for the pencil storyboard · click a shot to play from there':'للستوري بورد بالقلم · اضغط على لقطة تشتغل من عندها','for the pencil storyboard · tap a shot to play from there':'للستوري بورد بالقلم · اضغط على لقطة تشتغل من عندها',
 'to open its shots':'تفتح لقطاته','Point at a drawing to see the shot ·':'أشّر على رسمة تشوف لقطتها ·','Tap a drawing to watch from it ·':'اضغط على رسمة تشتغل من عندها ·',
 // real
 'to see every cut · drag the timeline to scrub ·':'تشوف كل الكتات · اسحب التايملاين للتقديم ·','Point at a cut to play it ·':'أشّر على كت يشتغل ·','Tap a cut to watch from there ·':'اضغط على كت تشوف من عنده ·',
 'to watch from there ·':'تشوف من عنده ·','back to the edit':'رجوع للمونتاج',
 // ads
 'Scrolled past':'تعدّيتها','Stopped by us':'وقّفتك','Scrolling':'تقليب','Not ours':'مو حقنا',
 'to watch it big ·':'تشوفه كبير ·','to keep going':'تكمّل','next ad ·':'الإعلان اللي بعده ·','back to the feed':'رجوع للفيد','the feed ·':'في الفيد ·','the feed':'في الفيد','one of ours to watch it big':'على واحد من شغلنا تشوفه كبير',
 // music
 'Beat sound · off':'صوت الإيقاع · مقفول','Beat sound · on':'صوت الإيقاع · شغّال','Paused':'موقّف','· on the beat':'· على الإيقاع','· lands on beat':'· تنزل على الضربة','Cut':'كت',
 'next song ·':'الأغنية اللي بعدها ·','pause ·':'إيقاف ·','back to the shelf':'رجوع للرف','→ Next world ·':'← العالم اللي بعده ·','→ Next ·':'← التالي ·','→ Next world · Motion':'← العالم اللي بعده · موشن',
 'next world · Motion ·':'العالم اللي بعده · موشن ·','Next world':'العالم اللي بعده',
 // motion
 'at a title ·':'على عنوان ·','the film left / right ·':'الفيلم يمين / يسار ·','to zoom in ·':'للتقريب ·','to zoom out ·':'للتبعيد ·','to close':'للإغلاق','left / right to scrub ·':'يمين / يسار للتقديم ·','to pause ·':'للإيقاف ·',
 'a title ·':'على عنوان ·','the film to scrub ·':'الفيلم للتقديم ·','it to zoom in':'عليه للتقريب',
 // posts
 'designs · sorted by the idea, not the date':'تصميم · مرتبة حسب الفكرة، مو التاريخ','· One picture says the whole idea':'· صورة وحدة تقول الفكرة كلها','The end of the index':'نهاية الفهرس',
 'next idea ·':'الفكرة اللي بعدها ·','click a design to open it':'اضغط على تصميم يفتح','tap a design to open it':'اضغط على تصميم يفتح','idea by idea ·':'فكرة فكرة ·','pick a design ·':'اختر تصميم ·','click or':'اضغط أو','to open':'يفتح',
 'back to the index':'رجوع للفهرس','or click: start a project ·':'أو اضغط: ابدأ مشروعك ·','back up':'رجوع لفوق','next design ·':'التصميم اللي بعده ·','a design to open it':'على تصميم يفتح','a design ·':'تصميم ·','pull down: all the worlds':'اسحب لتحت: كل العوالم',
 'Stopped':'وقفت','Pause':'إيقاف','all the worlds · click a design to open it':'كل العوالم · اضغط على تصميم يفتح','pick a design · click or':'اختر تصميم · اضغط أو',
 '· A client’s story, in gold':'· قصة عميل، بالذهبي','· A person, a scene, a story':'· شخص، مشهد، قصة','· An event, a day of the year':'· مناسبة، يوم من السنة','· Atmosphere before message':'· الإحساس قبل الرسالة',
 '· Letters that carry the idea':'· حروف تشيل الفكرة','· The launch beat':'· لحظة الإطلاق','· The sales piece':'· التصميم اللي يبيع','· Told across four slides':'· تنحكي على أربع سلايدات',
 'Swipe ← → songs · swipe ↓ shelf':'اسحب ← → الأغاني · اسحب ↓ الرف',
 'Every cut, on the beat':'كل كت على الإيقاع','· Space to play':'· المسافة للتشغيل','· Tap to play':'· اضغط للتشغيل','The eight shots':'اللقطات الثمان','The pencil storyboard':'الستوري بورد بالقلم',
 'Hajj song · Labbaik Rabbi':'أغنية حج · لبيك ربي','National song · Saudi Founding Day':'أغنية وطنية · يوم التأسيس السعودي','National song · Saudi National Day':'أغنية وطنية · اليوم الوطني السعودي',
 'Tap a cut to play it ·':'اضغط على كت يشتغل ·','Scroll ↓ to play':'انزل ↓ للتشغيل','Swipe ↑ to play':'اسحب ↑ للتشغيل',
 'Swipe':'اسحب','try to scroll past':'حاول تتعدّاه','watch it big':'شوفه كبير','flip the records':'قلّب الأسطوانات','on the beat':'على الإيقاع',
 'Drag ← →':'اسحب ← →','Keep swiping · next world':'كمّل سحب · العالم اللي بعده','Keep swiping':'كمّل سحب','a title':'على عنوان','scrub the film':'قدّم الفيلم','a design · pull down: all the worlds':'تصميم · اسحب لتحت: كل العوالم','next idea':'الفكرة اللي بعدها','open a design':'افتح تصميم','SWIPE UP':'اسحب لفوق',
 // tour
 'Your ad gets one second.':'إعلانك له ثانية وحدة.','Eight films. You’re driving.':'ثمان أفلام. وأنت اللي تسوق.','One film from $600 · 50% to start':'الفيلم من 600 دولار · 50% بالبداية',
 'VIEWS · INSTAGRAM':'مشاهدة · إنستقرام','FRAMES':'فريمات','BOARD':'البورد','BEFORE':'قبل','SOUND':'الصوت','SOUND OFF':'الصوت مقفول','SCROLL':'انزل'
  };
  var H={
 'Mostvideosgetscrolledpast.':'<span>أغلب</span><span>الفيديوهات</span><br><span>الناس</span><span><b class=pp style="font-weight:300;display:inline-block">تتعدّاها.</b></span>',
 'Videosthatpull.':'<span>فيديوهات</span><span><b>تشدّ.</b></span>',
 'AIFilms':'<b>أفلام</b> AI','RealShoots':'<b>تصوير</b> حقيقي','Ads':'<b>إعلانات</b>','MusicVideos':'<b>كليبات</b>','Motion':'<b>موشن</b>','GraphicDesign':'<b>جرافيك</b> ديزاين',
 'P:Videosthatpull.':'<i>فيديوهات</i> <b><i>تشدّ.</i></b>',
 'P:Onafeed,avideogetstwoseconds.Wemaketheonespeoplestopfor.':'<i>على الفيد، الفيديو له ثانيتين بس.</i><br><i>نسوّي الفيديو اللي <b>يوقّف الناس.</b></i>',
 'Onefixedprice,agreedfirst.':'سعر واحد ثابت، <b>نتفق عليه أول.</b>','Telluswhatyouneed.':'قول لنا <b>وش تحتاج.</b>','Senditinonego.':'أرسله <b>مرة وحدة.</b>',
 // ---- worlds + tour ----
 '.tg:Videosthatpull.':'فيديوهات <b>تشدّ</b>.',
 'Yoursong.Ourpicture.':'أغنيتك.<br>والصورة <b>علينا.</b>',
 'Trytoscrollpast.':'حاول <b>تتعدّاه.</b>','Keepgoing.Scrollpastthenextone.':'كمّل. <br>حاول <b>تتعدّى</b> اللي بعده.','Thatwasallofours.Next:Music.':'هذا كل شغلنا. <br>اللي بعده: <b>الكليبات.</b>','Youstopped.That’sthejob.':'وقفت. <br><b>هذا شغلنا.</b>',
 'That’stheindex.':'هذا <b>الفهرس.</b>','18designs,9kindsofidea.Yourscouldbethenextone.':'18 تصميم، 9 أنواع أفكار.<br>واللي بعده ممكن يكون حقك.',
 'Everyoneisscrolling.':'الكل <span class="pw">يقلّب</span>.','Oursmakethemstop.':'وفيديوهاتنا <span class="pw">توقّفهم</span>.','Yourbrandisnext.':'الدور على <span class="pw">براندك</span>.',
 'Anationalsong.Made100%AI.':'أغنية وطنية. مصنوعة <span class="pw">100% بالـAI</span>.','Noset.Nocast.Awholehorrorseries.':'بلا لوكيشن. بلا ممثلين. <span class="pw">مسلسل</span> رعب كامل.',
 'Shotinanoffice.Lookslikethefuture.':'تصوّر في مكتب. وشكله من <span class="pw">المستقبل</span>.','Adspeoplewatchtotheend.':'إعلانات الناس تكملها <span class="pw">للآخر</span>.',
 'Aseriestheycomebackfor.':'مسلسل الناس <span class="pw">ترجع</span> له.','Onefeelingtheyremember.':'إحساس واحد <span class="pw">يتذكرونه</span>.',
 'Onewhiteroom.Awholeanimatedworld.':'غرفة بيضا وحدة. <span class="pw">عالم</span> أنيميشن كامل.','Thepennevertouchedtheeye.':'القلم ما لمس <span class="pw">العين</span> أبداً.',
 'AIstoryboard→AIfilm':'ستوري بورد AI <b>←</b> فيلم AI','Pencilboard→AIfilm':'بورد بالقلم <b>←</b> فيلم AI','Realshoot+AIworld':'تصوير حقيقي <b>+</b> عالم AI',
 'Board→layers→film':'بورد <b>←</b> طبقات <b>←</b> فيلم','Pencilboard→animatedworld':'بورد بالقلم <b>←</b> عالم أنيميشن','Shotoncamera+3DVFX':'تصوير بالكاميرا <b>+</b> 3D VFX'
  };
  // text that carries a title, a count or a duration: [pattern, Arabic] (titles stay English)
  var plu=function(n,few,many){n=+n;return n+' '+(n>2&&n<11?few:many)};
  var P=[
   [/^Film · (\d+:\d\d)$/,'فيلم · $1'],[/^Film · (\d+:\d\d) · (\d+) cuts$/,'فيلم · $1 · $2 كت'],
   [/^Series · (\d+) films$/,function(m,n){return 'مسلسل · '+plu(n,'أفلام','فيلم')}],
   [/^Motion · ([\d:]+) · (\d+:\d\d)$/,'موشن · $1 · $2'],[/^Ad · (.+)$/,'إعلان · $1'],
   [/^to (open|watch|play) (.+?)( ·)?$/,function(m,v,t,d){return {open:'تفتح ',watch:'تشوف ',play:'تشغّل '}[v]+t+(d||'')}],
   [/^(\d+) designs?$/,function(m,n){return plu(n,'تصاميم','تصميم')}],[/^(\d+) music videos?$/,function(m,n){return plu(n,'كليبات','كليب')}],
   [/^(\d+) films · (\d+) series$/,function(m,a,b){return plu(a,'أفلام','فيلم')+' · '+plu(b,'مسلسلات','مسلسل')}],
   [/^Cut (\d+) of (\d+)$/,'كت $1 من $2'],[/^(.+?) · (\d+) of (\d+)$/,'$1 · $2 من $3'],
   [/^of (\d+)( ·)?$/,'من $1$2'],
   [/^(\d+:\d\d) · (\d+) cuts$/,'$1 · $2 كت'],
   [/^(\d+) · (\d+:\d\d) · swipe ← →$/,'$1 · $2 · اسحب ← →']
  ];
  var tr=function(s){if(D[s]!=null)return D[s];for(var i=0;i<P.length;i++)if(P[i][0].test(s))return s.replace(P[i][0],P[i][1]);return null};
  // Graphic Design's idea names only on that page (Story is also a package name, which stays English)
  if(/posts\.html/.test(location.pathname)){var K={'Metaphor':'استعارة','Human':'إنسان','Moment':'لحظة','Reveal':'كشف','Type':'حروف','Story':'قصة','Mood':'إحساس','Client':'العميل','Offer':'عرض'};for(var kk in K)D[kk]=K[kk]}
  window.mgAdd=function(o){var k;if(o.D)for(k in o.D)D[k]=o.D[k];if(o.H)for(k in o.H)H[k]=o.H[k]};
  var key=function(s){return s.replace(/\s+/g,'')};
  var ATTR=['aria-label','placeholder','title'];
  var inl=function(e){var c=e.querySelectorAll('*');for(var i=0;i<c.length;i++)if(c[i].id||!/^(SPAN|B|I|EM|STRONG|BR|SMALL|U|SUP)$/.test(c[i].tagName))return false;return true};
  // every swap is recorded (a whole line keeps its original child nodes, so the page's animations still hold them), so the switch can turn the page back to English in place (no reload, you stay where you are)
  var RT=[],RH=[],RA=[],MG=[],TPL=false;
  var mark=function(p){if(p&&p.nodeType===1){p.setAttribute('dir','rtl');p.classList.add('t-ar')}};
  var keep=function(e){if(TPL&&e&&e.nodeType===1&&!e.hasAttribute('data-mgo')){MG.push(e.innerHTML);e.setAttribute('data-mgo',MG.length-1)}};
  // a live flip on a line the page already animated in: the new Arabic words take the shown state of the English words
  // (same tag, same rank; the last of a tag maps to the last, so the bold pull word stays the pull word)
  var LIVE=false;function look(old,e){var by={};old.forEach(function(o){(by[o.tagName]=by[o.tagName]||[]).push(o)});
    var nw=[].slice.call(e.querySelectorAll('*')),cnt={},tot={};nw.forEach(function(n){tot[n.tagName]=(tot[n.tagName]||0)+1});
    nw.forEach(function(n){var t=n.tagName,k=cnt[t]=(cnt[t]||0)+1,l=by[t];if(!l)return;var o=k===tot[t]?l[l.length-1]:l[Math.min(k-1,l.length-1)];
      for(var i=0;i<o.classList.length;i++)n.classList.add(o.classList[i]);if(o.style.cssText)n.setAttribute('style',o.style.cssText+';'+(n.getAttribute('style')||''))})}
  function run(root){
    if(!AR||!root)return;
    // 1) multi-element lines
    var els=root.querySelectorAll?[].slice.call(root.querySelectorAll('*')):[];if(root.nodeType===1)els.unshift(root);
    for(var i=0;i<els.length;i++){var e=els[i];if(!e.firstElementChild||/^(SCRIPT|STYLE|SVG|svg|CANVAS|VIDEO)$/.test(e.tagName))continue;
      var t=e.textContent;if(t.length>160)continue;var k=key(t),v=e.classList.length?H['.'+e.classList[0]+':'+k]:null;if(v==null)v=H[e.tagName+':'+k];if(v==null)v=H[k];
      if(v!=null&&e.innerHTML!==v&&inl(e)){keep(e);if(!TPL)RH.push([e,[].slice.call(e.childNodes)]);var old=LIVE?[].slice.call(e.querySelectorAll('*')):null;e.innerHTML=v;if(old)look(old,e);mark(e)}}
    // 2) text nodes
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,todo=[];
    while(n=w.nextNode()){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName)||(TPL&&p.nodeType!==1))continue;var s=n.nodeValue.trim().replace(/\s+/g,' ');if(s&&/[A-Za-z]/.test(s)&&tr(s)!=null)todo.push(n)}
    todo.forEach(function(n){var s=n.nodeValue,t=s.trim(),a=s.replace(t,tr(t.replace(/\s+/g,' ')));keep(n.parentNode);if(!TPL)RT.push([n,s,a]);n.nodeValue=a;mark(n.parentNode)});
    // 3) attributes
    ATTR.forEach(function(a){var l=root.querySelectorAll?[].slice.call(root.querySelectorAll('['+a+']')):[];if(root.nodeType===1&&root.hasAttribute(a))l.push(root);for(var j=0;j<l.length;j++){var x=l[j].getAttribute(a);if(D[x]!=null){if(TPL){if(!l[j].hasAttribute('data-mga'))l[j].setAttribute('data-mga',a+'\u0001'+x)}else RA.push([l[j],a,x,D[x]]);l[j].setAttribute(a,D[x])}}});
  }
  // translate an HTML string before the page inserts it (the English is kept in data-mgo for the way back)
  window.mgT=function(html){if(!AR)return html;var t=document.createElement('template');t.innerHTML=html;var w=H[key(t.content.textContent)];
    if(w!=null&&/[A-Za-z]/.test(html)){MG.push(html);return '<span class="t-ar" dir="rtl" data-mgw data-mgo="'+(MG.length-1)+'">'+w+'</span>'}
    TPL=true;try{run(t.content)}finally{TPL=false}var d=document.createElement('div');d.appendChild(t.content);return d.innerHTML};
  var ff=document.createElement('style');ff.textContent='@font-face{font-family:"Hazm";font-style:normal;font-weight:300 700;font-display:swap;src:url('+BASE+'fonts/hazm-ar.woff2) format("woff2");unicode-range:U+0600-06FF,U+200C-200F}.mglang{cursor:pointer}'
   +'.t-ar,.t-ar *{font-family:Hazm,Outfit,system-ui,sans-serif!important;letter-spacing:0!important;text-transform:none!important;word-spacing:.22em}'
   +'html.mg-ar input,html.mg-ar textarea{font-family:Hazm,Outfit,system-ui,sans-serif}'
   // the Start a project panel is a form, not art: it reads right to left (the brief itself stays English for now)
   +'html.mg-ar #ci{direction:rtl}html.mg-ar #ci .bfo{direction:ltr;unicode-bidi:isolate;display:block;text-align:left}html.mg-ar #ci .sk{text-align:right}html.mg-ar #ci .sk .ar{margin-left:0;margin-right:auto}html.mg-ar #ci .sk .ar i{transform:scaleX(-1)}html.mg-ar #ci .ctop{direction:ltr}html.mg-ar #ci b>i.t-ar{margin-inline-start:.35em}'
   // in the worlds the layout stays left to right: an Arabic line keeps the side its box was designed for
   +(/intro\.html|\/$|index\.html/.test(location.pathname)?'':':where(.t-ar){text-align:match-parent}');
  (document.head||document.documentElement).appendChild(ff);
  var fontOnce=false;function font(){if(fontOnce)return;fontOnce=true;try{var pl=document.createElement('link');pl.rel='preload';pl.as='font';pl.type='font/woff2';pl.crossOrigin='anonymous';pl.href=BASE+'fonts/hazm-ar.woff2';document.head.appendChild(pl)}catch(_){}}
  var mo=new MutationObserver(function(rs){if(!AR)return;for(var i=0;i<rs.length;i++){var r=rs[i];
    if(r.type==='characterData'){var p=r.target.parentNode;if(p)run(p)}
    else for(var j=0;j<r.addedNodes.length;j++){var a=r.addedNodes[j];if(a.nodeType===1)run(a);else if(a.nodeType===3&&a.parentNode)run(a.parentNode)}}});
  mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  function flag(){var h=document.documentElement;h.lang=AR?'ar':'en';h.classList.toggle('mg-ar',AR);window.MG_LANG=AR?'ar':'en';
    var bs=document.querySelectorAll('.mglang');for(var i=0;i<bs.length;i++)window.mgLabel(bs[i])}
  function toAR(){if(AR)return;AR=true;font();flag();if(document.body){LIVE=document.readyState!=='loading';try{run(document.body)}finally{LIVE=false}}}
  function toEN(){if(!AR)return;AR=false;var i,r;
    for(i=RH.length-1;i>=0;i--){r=RH[i];if(r[0].isConnected&&r[0].classList.contains('t-ar'))r[0].replaceChildren.apply(r[0],r[1])}
    for(i=RT.length-1;i>=0;i--){r=RT[i];if(r[0].nodeValue===r[2])r[0].nodeValue=r[1]}
    for(i=0;i<RA.length;i++){r=RA[i];if(r[0].getAttribute(r[1])===r[3])r[0].setAttribute(r[1],r[2])}
    var e,g=0;while((e=document.querySelector('[data-mgo]'))&&g++<5000){var o=MG[+e.getAttribute('data-mgo')];if(o==null){e.removeAttribute('data-mgo');continue}
      if(e.hasAttribute('data-mgw')){var tp=document.createElement('template');tp.innerHTML=o;e.replaceWith(tp.content)}else{e.removeAttribute('data-mgo');e.innerHTML=o}}
    var ma=document.querySelectorAll('[data-mga]');for(i=0;i<ma.length;i++){var x=ma[i].getAttribute('data-mga').split('\u0001');ma[i].setAttribute(x[0],x[1]);ma[i].removeAttribute('data-mga')}
    var ta=document.querySelectorAll('.t-ar');for(i=0;i<ta.length;i++){ta[i].classList.remove('t-ar');if(ta[i].getAttribute('dir')==='rtl')ta[i].removeAttribute('dir')}
    RT=[];RH=[];RA=[];flag()}
  function apply(l){if(l==='ar')toAR();else toEN()}
  // the switch: flips THIS page where you stand, and every other open page of the site (the tour layer too) through storage
  window.mgSetLang=function(l){try{localStorage.setItem('mg-lang',l)}catch(_){}
    try{if(/[?&]lang=/.test(location.search))history.replaceState(history.state,'',location.href.replace(/([?&])lang=(ar|en)&?/,'$1').replace(/[?&](#|$)/,'$1'))}catch(_){}
    apply(l);var fr=document.querySelectorAll('iframe');for(var i=0;i<fr.length;i++)try{fr[i].contentWindow.mgSetLang&&fr[i].contentWindow.mgSetLang(l)}catch(_){}};
  addEventListener('storage',function(e){if(e.key==='mg-lang'&&e.newValue)apply(e.newValue)});
  // back/forward cache: a page shown again follows the language chosen meanwhile
  addEventListener('pageshow',function(){try{apply(localStorage.getItem('mg-lang')||'en')}catch(_){}});
  window.mgLabel=function(b){b.textContent=AR?'EN':'عربي';b.setAttribute('lang',AR?'en':'ar');b.setAttribute('aria-label',AR?'English':'العربية');b.style.fontFamily=AR?'':'Hazm,Outfit,sans-serif';b.style.letterSpacing=AR?'':'0'};
  if(AR){AR=false;toAR()}
  document.addEventListener('DOMContentLoaded',function(){run(document.body)});
})();
// the switch: one small "عربي / EN" item in the top bar of every page (the tour: next to its Sound button)
(function(){
  function mk(){var b=document.createElement('span');b.className='mglang';b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('data-noswipe','');window.mgLabel(b);
    var go=function(e){e.stopPropagation();e.preventDefault();window.mgSetLang(window.MG_LANG==='ar'?'en':'ar')};
    ['pointerdown','mousedown','touchstart','pointerup','mouseup','touchend'].forEach(function(k){b.addEventListener(k,function(e){e.stopPropagation()},{passive:true})});
    b.addEventListener('click',go);b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')go(e)});return b}
  // every screen that covers the top bar gets its own switch: the Start a project panel (next to its logo),
  // the opening intro (top right), the tour (next to Sound, above its start gate). Re-checked as screens come and go.
  function fix(b,css){b.style.cssText+=';position:'+(css.pos||'fixed')+';z-index:'+(css.z||46)+';color:'+(css.c||'var(--ce,#f3e9dc)')+';font-size:10px;font-weight:500;padding:8px;line-height:1;opacity:.85';if(!b.style.fontFamily)b.style.fontFamily='Outfit,sans-serif'}
  function ensure(){
    var nav=document.querySelector('.top nav');if(nav&&!nav.querySelector('.mglang'))nav.insertBefore(mk(),nav.firstChild);
    var ct=document.querySelector('#ci .ctop');if(ct&&!ct.querySelector('.mglang')){var c=mk();c.style.marginLeft='22px';c.style.padding='8px';c.style.opacity='.8';ct.appendChild(c)}
    var fi=document.getElementById('fi');if(fi&&!fi.querySelector(':scope>.mglang')){var f=mk();fix(f,{z:31,pos:'absolute',c:'#F4EEE6'});fi.appendChild(f);var sk=fi.querySelector('.skip');(function pf(){if(!f.isConnected)return;var r=sk&&sk.getBoundingClientRect();if(r&&r.width){f.style.top=Math.round(r.top+(r.height-f.offsetHeight)/2)+'px';f.style.right=Math.round(innerWidth-r.left+10)+'px'}else{f.style.top='22px';f.style.right='26px'}setTimeout(pf,500)})()}
    var snd=document.getElementById('snd');if(snd&&document.getElementById('mark')&&!document.querySelector('.mglang.mgl-snd')){var b=mk();b.classList.add('mgl-snd');fix(b,{z:2000});
      document.body.appendChild(b);var pos=function(){var r=snd.getBoundingClientRect();b.style.top=Math.round(r.top+(r.height-b.offsetHeight)/2)+'px';b.style.right=Math.round(innerWidth-r.left+6)+'px'};
      pos();addEventListener('resize',pos);try{new ResizeObserver(pos).observe(snd);new ResizeObserver(pos).observe(b)}catch(_){setInterval(pos,500)}}
  }
  ensure();document.addEventListener('DOMContentLoaded',ensure);setInterval(ensure,400);
})();
