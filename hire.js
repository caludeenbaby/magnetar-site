// MAGNETAR hire pages: the brief form opens WhatsApp or email with the brief filled in. No backend, no form service.
(function(){
  var f=document.getElementById('brief');if(!f)return;
  var AR=f.getAttribute('data-lang')==='ar',WA='201015635673',MAIL='magnetarstudio.hq@gmail.com';
  var L=AR?{head:'بريف مشروع جديد — MAGNETAR',Name:'الاسم',Company:'الشركة',Country:'الدولة',Need:'وش تحتاج',Budget:'الميزانية',Deadline:'الموعد',Message:'الرسالة',subj:'New project brief'}
         :{head:'New project brief — MAGNETAR',Name:'Name',Company:'Company',Country:'Country',Need:'What I need',Budget:'Budget',Deadline:'Deadline',Message:'Message',subj:'New project brief'};
  var to='wa';
  f.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-to]');if(b)to=b.getAttribute('data-to')});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f.reportValidity&&!f.reportValidity())return;
    var lines=[L.head,''];
    ['Name','Company','Country','Need','Budget','Deadline','Message'].forEach(function(k){
      var el=f.elements[k];var v=el&&String(el.value||'').trim();if(!v)return;
      lines.push(k==='Message'?'\n'+L[k]+':\n'+v:L[k]+': '+v);
    });
    var txt=lines.join('\n');
    if(to==='mail')location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(L.subj)+'&body='+encodeURIComponent(txt);
    else{var u='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);var w=window.open(u,'_blank');if(w){try{w.opener=null}catch(_){}}else location.href=u}
  });
})();
