/* Notis module: setari — Setări (modal). See MODULES.md */
'use strict';
(function(){var M=$('modal');if(!M)return;var card=M.querySelector('.card');
 var css=document.createElement('style');css.textContent=
 '#tbLib .tbl{list-style:none;margin:6px 0;padding:0}#tbLib .tbr{display:flex;align-items:center;gap:10px;padding:7px 4px;border-bottom:1px solid var(--line);background:transparent;touch-action:pan-y}#tbLib .tbr.drg{transition:none!important;background:rgba(var(--s1R),.9);box-shadow:0 4px 14px rgba(0,0,0,.4);border-radius:10px;position:relative;z-index:3}'+
 '#tbLib .tbh{cursor:grab;font-size:20px;opacity:.7;padding:0 6px;touch-action:none;-webkit-user-select:none;user-select:none}#tbLib .tbd{width:12px;height:12px;border-radius:50%;flex:none;background:var(--tc,var(--cyan))}#tbLib .tbn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#tbLib .tbr.off .tbn{opacity:.5}'+
 '#tbLib input[type=checkbox]{width:22px;height:22px;accent-color:var(--cyan);flex:none;margin:0}#tbLib .tbui{background:none;border:1px solid var(--line);border-radius:8px;font-size:17px;padding:2px 6px;color:inherit;cursor:pointer}'+
 '#tbLib .tbsep{height:1px;background:var(--line);margin:10px 0 4px;opacity:.8}#tbLib .tbex{font-size:12px;opacity:.7;text-transform:uppercase;letter-spacing:.06em}#tbLib .hint{font-size:12px;opacity:.75;line-height:1.35;margin-top:6px}'+
 '#tbLib .tblk{display:flex;align-items:center;gap:8px;width:100%;background:rgba(var(--s1R),.35);border:1px solid var(--line);border-radius:12px;padding:9px 12px;color:var(--txt);font:inherit;cursor:pointer}#tbLib .tblk i{flex:1;border-bottom:2px dotted var(--line);height:0;margin-top:8px}#tbLib .tblk b{font-weight:400;font-size:12px;opacity:.75}'+
 '#tbLib .tbpin{display:none;gap:8px;margin-top:6px}#tbLib .tbpin.on{display:flex}#tbLib .tbpin .btn{flex:1}#tbLib.lkd .tbl,#tbLib.lkd .tbsep,#tbLib.lkd .tbex,#tbLib.lkd #tbHint{display:none}'+
 '#tbLib .tbuic{display:none;flex-wrap:wrap;gap:6px;margin-top:8px}#tbLib .tbuic.on{display:flex}#tbLib .tbuic button{font-size:20px;width:40px;height:40px;border-radius:10px;border:1px solid var(--line);background:rgba(var(--s1R),.35);cursor:pointer}#tbLib .tbuic button.cur{border-color:var(--cyan);box-shadow:0 0 0 1px var(--cyan)}'+
 '#dsgn .dsub{border-top:1px solid var(--line)}#dsgn .dsub:first-child{border-top:0}#dsgn .dsh{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 2px;font-family:Oswald,sans-serif;font-weight:300;font-size:13px;letter-spacing:.02em;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}#dsgn .dsb{display:none;padding-bottom:8px}#dsgn .dsub.open>.dsb{display:block}#dsgn .dsub.open>.dsh{color:var(--cyan)}#dsgn .dsub[data-k="th"]>.dsb{display:block!important}#dsgn .dsub[data-k="th"]>.dsh::after{transform:rotate(180deg)!important;opacity:1!important}'+
 '#fMsg textarea{width:100%;box-sizing:border-box;margin:8px 0;min-height:84px;resize:vertical}#fMsg .hint{font-size:12.5px;opacity:.8;line-height:1.4;white-space:pre-line}#sVer .sverv{font-size:13px;opacity:.85;font-family:system-ui,sans-serif;font-weight:400;letter-spacing:0;text-transform:none}.upre{margin-right:2px}';
 document.head.appendChild(css);
 /* ---- DESIGN ---- */
 var thH=[].filter.call(card.querySelectorAll('.sec.pvsec'),function(x){return x.nextElementSibling&&x.nextElementSibling.querySelector('#thRow')})[0];
 var bgH=[].filter.call(card.querySelectorAll('.sec.pvsec'),function(x){return x.nextElementSibling&&x.nextElementSibling.querySelector('#bgRow')})[0];
 var icF=$('icoField'),icH=icF&&icF.previousElementSibling;
 if(thH&&bgH&&icF){var D=document.createElement('div');D.className='sec';D.textContent=TR('Design');var B=document.createElement('div');B.className='field';B.id='dsgn';
  var ds={};try{ds=JSON.parse(localStorage.getItem('nt_dsub')||'{}')||{}}catch(e){}
  function sub(k,title,peek,els){var stay=k==='th';var w=document.createElement('div');w.className='dsub'+((stay||ds[k])?' open':'');w.dataset.k=k;var h=document.createElement('div');h.className='dsh';h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded',(stay||ds[k])?'true':'false');var sp=document.createElement('span');sp.textContent=title;h.appendChild(sp);if(peek)h.appendChild(peek);var b=document.createElement('div');b.className='dsb';els.forEach(function(e){if(e)b.appendChild(e)});w.appendChild(h);w.appendChild(b);
   var tg=function(e){if(e&&e.target.closest('.peekb'))return;if(stay){w.classList.add('open');h.setAttribute('aria-expanded','true');return}var o=!w.classList.contains('open');w.classList.toggle('open',o);h.setAttribute('aria-expanded',o?'true':'false');ds[k]=o?1:0;try{localStorage.setItem('nt_dsub',JSON.stringify(ds))}catch(_){}};h.addEventListener('click',tg);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}});B.appendChild(w)}
  thH.parentNode.insertBefore(D,thH);thH.parentNode.insertBefore(B,thH);
  var thF=thH.nextElementSibling,bgF=bgH.nextElementSibling;
  sub('th',TR('Teme'),thH.querySelector('.peekb'),[thF]);
  sub('ts',TR('Stil taburi'),null,[$('fTst')]);
  sub('font',TR('Font'),null,[$('fFont')]);sub('ssv',TR('Protecție ecran'),null,[$('fSsv')]);
  sub('bg',TR('Fundal'),bgH.querySelector('.peekb'),[bgF]);
  sub('fine',TR('Setări fine'),null,[$('fBgk'),$('fNrp'),$('fSmg'),$('fCdo'),$('fCbd')]);
  sub('ico',TR('Iconiță'),null,[icF]);
  var tsl=$('fTst')&&$('fTst').querySelector('label');if(tsl)tsl.style.display='none';
  [thH,bgH,icH].forEach(function(x){if(x&&x.classList.contains('sec'))x.remove()})}
 /* ---- TABURI / Bibliotecă ---- */
 var EX=[['util','ut','Plăți','#5fd38d'],['med','med','Medicamente','#ff8a65'],['crm','crm','CRM','#f5d76e'],['task','tk','Sarcini','#8fd3ff']];
 var lib=$('tbLib'),uU=$('tbUser'),uE=$('tbEx'),unl=false;
 function pinGet(){var p=LS.get('ns_libpin',null);return p&&p.ct?p:null}
 function locked(){return !!pinGet()&&!unl}
 function row(t,ex){var on=t?!t.off:false,id=t?t.id:'x:'+ex[0];return '<li class="tbr'+(on?'':' off')+'" data-id="'+esc(id)+'"'+((t&&t.color)||ex?' style="--tc:'+esc((t&&t.color)||ex[3])+'"':'')+'><span class="tbh" aria-label="'+esc(TR('Mută'))+'">≡</span><span class="tbd"></span><span class="tbn ux">'+esc(t?t.name:TR(ex[2]))+'</span>'+((t&&t.kind)||ex?'<button type="button" class="lk tbpc">('+esc(TR('precreate'))+'*)</button>':'')+(t&&isUrgTab(t)?'<button type="button" class="tbui" data-ui="1" aria-label="'+esc(TR('Iconiță urgență'))+'">'+esc(LS.get('ns_urgico','🚨'))+'</button>':'')+'<input type="checkbox"'+(on?' checked':'')+' aria-label="'+esc(TR('Arată pe pagina principală'))+'"></li>'}
 function render(){lib.classList.toggle('lkd',locked());var p=pinGet();$('tbLockS').textContent=p?(unl?TR('deblocată'):TR('protejată cu PIN')):TR('fără PIN');
  if(locked()){uU.innerHTML='';uE.innerHTML='';return}
  var hu='',he='';noteTabs.forEach(function(t){hu+=row(t)});EX.forEach(function(x){if(!noteTabs.some(function(t){return t.kind===x[0]}))hu+=row(null,x)});
  uU.innerHTML=hu;uE.innerHTML=he;var ui=$('tbUic'),cur=LS.get('ns_urgico','🚨');ui.innerHTML=URG_ICONS.map(function(c){return '<button type="button" class="'+(c===cur?'cur':'')+'" data-c="'+c+'">'+c+'</button>'}).join('')}
 window.tbLibRender=render;
 function pcInfo(){var o=document.createElement('div');o.className='pcov';o.innerHTML='<div class="pcbx" role="dialog"><div class="pct">'+esc(TR('Taburi precreate'))+'</div><div class="pcx">'+esc(TR('Taburi făcute deja de aplicație, cu structură pregătită (Medicamente, Utilități, CRM, Înregistrări). Le poți muta oriunde în listă cu ≡ sau ascunde cu bifa, ca pe celelalte.'))+'</div><button type="button" class="btn pcok">OK</button></div>';o.addEventListener('click',function(e){if(e.target===o||e.target.closest('.pcok'))o.remove()});document.body.appendChild(o)}
 function commit(){saveNotes();renderNotes();render()}
 lib.addEventListener('change',function(e){var c=e.target;if(c.type!=='checkbox')return;var li=c.closest('.tbr'),id=li.dataset.id;
  if(id.indexOf('x:')===0){if(!c.checked)return;var x=EX.filter(function(q){return 'x:'+q[0]===id})[0];var nid=x[1];while(findNT(nid))nid=x[1]+Math.random().toString(36).slice(2,5);noteTabs.push({id:nid,name:TR(x[2]),color:x[3],kind:x[0]});commit();toast(TR('Tab activat'));return}
  var t=findNT(id);if(!t)return;if(!c.checked&&noteTabs.filter(function(q){return !q.off&&q!==t}).length===0){c.checked=true;toast(TR('Cel puțin un tab rămâne vizibil'));return}
  if(c.checked)delete t.off;else t.off=1;commit()});
 lib.addEventListener('click',function(e){var pc=e.target.closest('.tbpc');if(pc){e.preventDefault();e.stopPropagation();pcInfo();return}var b=e.target.closest('[data-ui]');if(b){$('tbUic').classList.toggle('on');return}var c=e.target.closest('#tbUic button');if(c){LS.set('ns_urgico',c.dataset.c);$('tbUic').classList.remove('on');render();renderNotes();toast(TR('Iconiță urgență')+': '+c.dataset.c)}});
 /* drag & drop by ≡ inside its own group */
 /* v121: drag & drop by ≡ inside its own group: fresh rects + midpoints every move, modal scroll + autoscroll aware, FLIP neighbours, no page scroll */
 var dr=null;function scP(el){for(var p=el.parentNode;p&&p!==document.body;p=p.parentNode){var o=getComputedStyle(p).overflowY;if((o==='auto'||o==='scroll')&&p.scrollHeight>p.clientHeight)return p}return document.scrollingElement}
 function drPlace(){if(!dr)return;var li=dr.li,ul=dr.ul,y=dr.cy;li.style.transform='';var sibs=[].filter.call(ul.children,function(x){return x!==li&&x.classList.contains('tbr')}),ref=null;
  for(var k=0;k<sibs.length;k++){var r=sibs[k].getBoundingClientRect();if(y<r.top+r.height/2){ref=sibs[k];break}}
  var cur=li.nextElementSibling;while(cur&&!cur.classList.contains('tbr'))cur=cur.nextElementSibling;
  if(ref!==cur&&!(ref===null&&!cur)){var F=sibs.map(function(x){return x.getBoundingClientRect().top});ul.insertBefore(li,ref);
   sibs.forEach(function(x,k){var d=F[k]-x.getBoundingClientRect().top;if(d){x.style.transition='none';x.style.transform='translateY('+d+'px)';x.getBoundingClientRect();x.style.transition='transform .15s';x.style.transform=''}})}
  var top=li.getBoundingClientRect().top;li.style.transform='translateY('+(y-dr.off-top)+'px)'}
 function drTick(){if(!dr)return;var sc=dr.sc,R=sc===document.scrollingElement?{top:0,bottom:innerHeight}:sc.getBoundingClientRect(),v=0;if(dr.cy<R.top+44)v=-Math.ceil((R.top+44-dr.cy)/4);else if(dr.cy>R.bottom-44)v=Math.ceil((dr.cy-R.bottom+44)/4);if(v){var b=sc.scrollTop;sc.scrollTop+=v;if(sc.scrollTop!==b)drPlace()}dr.raf=requestAnimationFrame(drTick)}
 lib.addEventListener('pointerdown',function(e){var h=e.target.closest('.tbh');if(!h||dr)return;e.preventDefault();var li=h.closest('.tbr'),ul=li.parentNode;try{h.setPointerCapture(e.pointerId)}catch(_){}var r=li.getBoundingClientRect();dr={li:li,ul:ul,pid:e.pointerId,cy:e.clientY,off:e.clientY-r.top,sc:scP(ul)};li.classList.add('drg');document.documentElement.classList.add('tbdrag');dr.raf=requestAnimationFrame(drTick)});
 lib.addEventListener('pointermove',function(e){if(!dr||e.pointerId!==dr.pid)return;e.preventDefault();dr.cy=e.clientY;drPlace()},{passive:false});
 document.addEventListener('touchmove',function(e){if(!dr||!e.touches.length)return;if(e.cancelable)e.preventDefault();dr.cy=e.touches[0].clientY;drPlace()},{passive:false});
 function end(e){if(!dr||e&&e.pointerId!==undefined&&e.pointerId!==dr.pid)return;cancelAnimationFrame(dr.raf);var li=dr.li,ul=dr.ul;li.style.transform='';li.classList.remove('drg');document.documentElement.classList.remove('tbdrag');[].forEach.call(ul.children,function(x){x.style.transition='';x.style.transform=''});dr=null;var ids=[].map.call(ul.children,function(x){return x.dataset.id}).filter(function(x){return x&&x.indexOf('x:')!==0});var old=noteTabs.filter(function(t){return ids.indexOf(t.id)>=0}).map(function(t){return t.id});if(ids.join()!==old.join()){ntApplyOrder(ids);commit()}}
 lib.addEventListener('pointerup',end);lib.addEventListener('pointercancel',function(e){if(e.pointerType==='touch')return;end(e)});
 document.addEventListener('touchend',function(){if(dr)end()});
 document.addEventListener('touchcancel',function(){if(dr)end()});
 /* PIN lock */
 function pinMake(pl){if(!window.crypto||!crypto.subtle){toast(TR('Criptarea nu e disponibilă aici'));return}
  function s1(msg){pinShow({len:pl,title:TR('Alege un PIN pentru Bibliotecă'),msg:msg,done:function(p1){setTimeout(function(){s2(p1)},0);return true}})}
  function s2(p1){pinShow({len:pl,title:TR('Confirmă PIN-ul'),done:function(p2){if(p2!==p1){setTimeout(function(){s1(TR('PIN-urile nu se potrivesc'))},0);return true}
   var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));return lkDerive(p2,salt).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode('notis-lib'))}).then(function(ct){LS.set('ns_libpin',{n:pl,salt:b64e(salt),iv:b64e(iv),ct:b64e(ct)});unl=true;render();toast(TR('Biblioteca e protejată cu PIN'));return true})}})}
  s1()}
 function pinTry(p){var L=pinGet();return lkDerive(p,b64d(L.salt)).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(L.iv)},k,b64d(L.ct))}).then(function(b){return new TextDecoder().decode(b)==='notis-lib'}).catch(function(){return false})}
 function unlock(then){var L=pinGet();pinShow({bio:'lib',len:L.n,title:'🔒 '+TR('Bibliotecă')+TR(' · introdu PIN-ul'),done:function(p){return pinTry(p).then(function(ok){if(!ok)return TR('PIN greșit');unl=true;setTimeout(function(){render();if(then)then()},0);return true})}})}
 $('tbLock').addEventListener('click',function(){var pp=$('tbPinPick');if(!pinGet()){pp.classList.toggle('on');return}
  if(!unl){unlock();return}
  ask('Elimini PIN-ul Bibliotecii?',function(){localStorage.removeItem('ns_libpin');bioRm('lib');render();toast(TR('PIN eliminat'))})});
 $('tbPinPick').addEventListener('click',function(e){var b=e.target.closest('[data-pl]');if(!b)return;this.classList.remove('on');pinMake(+b.dataset.pl)});
 function ask(txt,yes){var cf=$('cfModal').querySelector('.cftxt'),ok=$('cfOk'),no=$('cfNo'),t0=cf.textContent,o0=ok.textContent,n0=no.textContent;cf.textContent=TR(txt);ok.textContent=TR('Da');no.textContent=TR('Nu');var rs=function(){setTimeout(function(){cf.textContent=t0;ok.textContent=o0;no.textContent=n0},300)};jvConfirm(function(){rs();yes()});var n1=no.onclick;no.onclick=function(){rs();if(n1)n1()}}
 /* opening TABURI while locked asks for the PIN first */
 var sh=$('secTabs');sh.addEventListener('click',function(e){if(locked()&&!sh.classList.contains('open')){e.stopImmediatePropagation();unlock(function(){sh.click()})}});
 new MutationObserver(function(){if(M.classList.contains('show')){render();if(locked())setTimeout(function(){sh.classList.remove('open');sh.setAttribute('aria-expanded','false')},0)}else{unl=false;$('tbUic').classList.remove('on');$('tbPinPick').classList.remove('on')}}).observe(M,{attributes:true,attributeFilter:['class']});
 render();
 /* ---- Comunică cu creatorul ---- */
 function ver(){var v='';try{if(window.NotisNative&&NotisNative.version)v=String(NotisNative.version()||'')}catch(_){}return v}
 (function(){var I=$('cmInfo');I.textContent='';I.classList.add('cmList');[TR('Dacă vrei ceva schimbat, modificat sau adăugat, trimite aici un mesaj.'),TR('Asistentul virtual se ocupă de prima interacțiune și verifică dacă aceeași cerere a mai fost făcută de alți utilizatori.'),TR('Fiecare utilizator primește un răspuns.'),TR('Oricine își poate spune părerea; cererile utilizatorilor Pro și Unlimited au prioritate.')].forEach(function(t){var d=document.createElement('div');d.className='cmLi';d.textContent=t;I.appendChild(d)})})();
 $('cmTx').placeholder=TR('Mesajul tău…');
 $('cmSend').textContent=TR('Trimite pe WhatsApp');
 $('cmSend').addEventListener('click',function(){var tx=$('cmTx').value.trim();if(!tx){toast(TR('Scrie mai întâi mesajul'));return}
  var n=window.notisWaNum?notisWaNum():'';if(!n){toast(TR('Numărul de WhatsApp nu e setat încă. Se pune în meniul creator.'));return}
  var v=ver(),meta='Notis '+(v?v+' · ':'')+'web '+NOTIS_WEB_REL+' · '+NOTIS_TIER+' · '+NL,body=tx+'\n\n—\n'+meta;
  if(window.notisWaOpen)notisWaOpen(body,n)});
 /* ---- Versiune: badge + „fă update acum” + update automat. Shell-ul se compară cu versiunea instalată, nu cu NOTIS_WEB_REL. ---- */
 var vb=$('sVer'),vv=$('sVerV'),apkN=null,apkPage='',webN=0;$('sVerL').textContent=TR('Versiune');
 var up=document.createElement('div');up.id='sVerUp';
 up.innerHTML='<label class="svrow" id="sVerAskR" hidden><input type="checkbox" id="sVerNow"> <span id="sVerAsk"></span></label><label class="svrow"><input type="checkbox" id="sVerAuto"> <span id="sVerAutoL"></span></label>';
 vb.insertAdjacentElement('afterend',up);
 $('sVerAsk').textContent=TR('Există versiune mai recentă, dorești să faci update acum?');
 $('sVerAutoL').textContent=TR('Update automat');
 $('sVerAuto').checked=!!LS.get('ns_autoupd',0);
 $('sVerNow').checked=!!LS.get('ns_upd_now',0);
 function vn(s){return String(s||'').replace(/[^0-9.]/g,'').split('.').map(function(x){return +x||0})}
 function gt(a,b){a=vn(a);b=vn(b);for(var i=0;i<3;i++){if((a[i]||0)!==(b[i]||0))return (a[i]||0)>(b[i]||0)}return false}
 function curLabel(){var v=ver(),sh=+(window.NOTIS_SHELL||0),seen=+LS.get('ns_shell_seen',0),prev=+LS.get('ns_shell_prev',0);if(sh&&seen&&sh!==seen){prev=seen;LS.set('ns_shell_prev',seen)}if(sh)LS.set('ns_shell_seen',sh);var base=v||('web '+(sh||NOTIS_WEB_REL));return base+(sh?' · '+(prev&&prev!==sh?prev+' acum '+sh:String(sh)):'')}
 function paint(){var has=!!(apkN||webN);vv.textContent=curLabel();var dot=vv.querySelector('.sverd');if(has&&!dot){dot=document.createElement('i');dot.className='sverd';dot.setAttribute('aria-hidden','true');vv.appendChild(dot)}if(!has&&dot)dot.remove();$('sVerAskR').hidden=!has;vb.classList.toggle('hasup',has);var ab=$('secAbout');if(ab)ab.classList.toggle('hasup',has);abPut()}
 function abPut(){var ab=$('secAbout');if(!ab)return;var s=ab.querySelector('.abver');if(!s){s=document.createElement('span');s.className='abver';ab.appendChild(s)}s.textContent=curLabel()}
 function shellNow(){return new Promise(function(ok){var n=+(window.NOTIS_SHELL||0);try{var c=navigator.serviceWorker&&navigator.serviceWorker.controller;if(!c){ok(n);return}var to=setTimeout(function(){ok(n)},700);function on(e){if(!e.data||e.data.type!=='notis-ver')return;clearTimeout(to);navigator.serviceWorker.removeEventListener('message',on);var m=/notis-shell-v(\d+)/.exec(String(e.data.v||''));ok(m?+m[1]:n)}navigator.serviceWorker.addEventListener('message',on);c.postMessage('notis-ver')}catch(_){ok(n)}})}
 function checkApk(v){return fetch('https://cluj1313.github.io/notis/apk/version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return fetch('https://api.github.com/repos/cluj1313/notis-android/releases/latest',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){var as=(j.assets||[]).filter(function(x){return /\.apk$/i.test(x.name||'')});return{versionName:j.name,page:j.html_url,apk:as.length?as[0].browser_download_url:''}})}).then(function(j){var t=(/\d+\.\d+\.\d+/.exec(String(j.versionName||''))||[''])[0];apkPage=(j&&(j.apk||j.page))||apkPage;return t&&gt(t,v)?t:null}).catch(function(){return null})}
 function checkShell(){return Promise.all([shellNow(),fetch('sw.js',{cache:'no-store'}).then(function(r){return r.text()}).then(function(t){var m=/notis-shell-v(\d+)/.exec(t);return m?+m[1]:0}).catch(function(){return 0})]).then(function(a){return a[1]>a[0]?a[1]:0})}
 function openApk(page){page=page||apkPage||'https://github.com/cluj1313/notis-android/releases/latest';toast(TR('Se deschide actualizarea…'));setTimeout(function(){var ok=false;try{if(window.NotisNative&&NotisNative.openUri)ok=!!NotisNative.openUri(page)}catch(_){}if(!ok)location.href=page},400)}
 function doUp(){LS.set('ns_upd_now',0);var box=$('sVerNow');if(box)box.checked=false;var sw=navigator.serviceWorker,prep=sw&&sw.getRegistration?sw.getRegistration().then(function(r){if(r&&r.update)return r.update()}).catch(function(){}):Promise.resolve();
  if(webN){prep.then(function(){try{sessionStorage.setItem('ns_upd','1');if(apkN)sessionStorage.setItem('ns_apk_after',apkPage||'https://github.com/cluj1313/notis-android/releases/latest')}catch(_){}location.reload()});return}
  if(apkN&&ver()){prep.then(function(){try{if(window.NotisNative&&NotisNative.updCheck)NotisNative.updCheck()}catch(_){}openApk()});return}
  toast(TR('Ești deja la ultima versiune'))}
 function maybeAuto(){if(!LS.get('ns_autoupd',0)||!(apkN||webN))return;var id=(apkN||'')+'|'+(webN||''),k='ns_autoupd_did';if(LS.get(k,'')===id)return;LS.set(k,id);doUp()}
 window.__updGt=gt;function check(){vv.textContent=curLabel()+' · '+TR('se verifică…');var v=ver(),jobs=[];if(v)jobs.push(checkApk(v));else jobs.push(Promise.resolve(null));jobs.push(checkShell());Promise.all(jobs).then(function(rs){apkN=rs[0];webN=rs[1]||0;paint();maybeAuto();if(LS.get('ns_upd_now',0)){if(apkN||webN)doUp();else{LS.set('ns_upd_now',0);var n=$('sVerNow');if(n)n.checked=false;toast(TR('Ești deja la ultima versiune'))}}}).catch(function(){paint()})}
 up.addEventListener('change',function(e){if(e.target.id==='sVerAuto'){LS.set('ns_autoupd',e.target.checked?1:0);if(!e.target.checked)LS.set('ns_autoupd_did','');if(e.target.checked)maybeAuto();return}if(e.target.id==='sVerNow'){LS.set('ns_upd_now',e.target.checked?1:0);if(e.target.checked){toast(TR('Se verifică actualizarea…'));if(apkN||webN)doUp();else check()}}});
 if($('sSave'))$('sSave').addEventListener('click',function(){var a=$('sVerAuto');if(a)LS.set('ns_autoupd',a.checked?1:0);var n=$('sVerNow');if(n&&n.checked){LS.set('ns_upd_now',1);if(apkN||webN)doUp();else check()}});
 up.addEventListener('click',function(e){e.stopPropagation()});
 vb.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#sVerUp'))return;check()});
 vb.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();check()}});
 var vck=0;new MutationObserver(function(){if(M.classList.contains('show')&&Date.now()-vck>60000){vck=Date.now();check()}}).observe(M,{attributes:true,attributeFilter:['class']});
 /* v275: Setări — totul în secțiuni, plus deblocarea aleasă o singură dată */
 function nsRegroup(){if($('secApp'))return;var card=M.querySelector('.card'),anchor=$('sCancel')&&$('sCancel').closest('.mrow');if(!card||!anchor)return;
  var st=document.createElement('style');st.id='v275set';st.textContent='html[data-txc] #notesList .note>.t,html[data-txc] #notesList .note .nsl,html[data-txc] #notesList .note .sepp,html[data-txc] #nfTitle,html[data-txc] #nfText,html[data-txc] #nfItems .ci:not(.done) .cit,html[data-txc] #nfBlocks .nbt,html[data-txc] #nfView{color:var(--txc)!important}'+
   '#ulkPick{display:flex;flex-direction:row;gap:8px;margin-top:12px}#ulkPick button{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:6px;flex:1;width:auto;min-height:44px;padding:6px 6px;border-radius:999px;border:0;background:rgba(127,127,127,.28);color:var(--mut);font:inherit;font-size:12px;font-weight:650;text-align:center;cursor:pointer}#ulkPick button.on{background:var(--cyan);color:var(--bg);box-shadow:none}#ulkPick .em{font-size:16px;width:auto}#ulkWhenBox{margin-top:4px;padding:12px 12px 8px;border:1.5px solid var(--cyan);border-radius:16px}#ulkWhenLab{display:block;margin:0 0 10px;font-size:14px;font-weight:750;letter-spacing:.02em;line-height:1.3;text-transform:uppercase}#ulkWhen{display:flex;flex-direction:row;gap:8px;width:100%;margin:0}#ulkWhen button{flex:1;width:auto;min-height:40px;padding:8px 10px;border-radius:999px;border:0;background:rgba(127,127,127,.28);color:var(--mut);font:inherit;font-size:13px;font-weight:650;text-align:center;justify-content:center;line-height:1.2;white-space:nowrap;cursor:pointer}#ulkWhen button.on{background:var(--cyan);color:var(--bg)}#ulkPick .em{font-size:16px;width:18px;text-align:center;flex:none;display:inline-flex;align-items:center;justify-content:center}#ulkPick .p9{width:18px;height:18px;display:inline-grid;grid-template-columns:repeat(3,4px);gap:3px}#ulkPick .p9 b{width:4px;height:4px;border-radius:50%;background:currentColor;display:block;padding:0}'+
   '#ulkPatSet .prow{display:flex;gap:8px;margin-top:8px}#ulkPatSet .prow .btn{flex:1}'+
   '#txcRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px}#txcRow button{min-width:44px;height:36px;padding:0 10px;border-radius:999px;border:1px solid var(--line);background:rgba(var(--s1R),.35);color:inherit;font:inherit;font-size:13px;cursor:pointer}#txcRow button.on{border-color:var(--cyan);box-shadow:0 0 0 1px var(--cyan)}#txcRow button i{display:block;width:18px;height:18px;border-radius:50%;border:1px solid rgba(127,127,127,.45)}#txcRow input[type=color]{width:44px;height:36px;padding:0;border:0;background:none;cursor:pointer}'+
   '#aboutBox .abh{font-weight:300;font-size:15px;letter-spacing:.04em;padding:12px 2px 4px}'+
   '#modal #secAbout.hasup::before{content:"";width:9px;height:9px;border-radius:50%;background:#ff3b30;box-shadow:0 0 0 3px rgba(255,59,48,.28);flex:none;margin-right:8px}';
  document.head.appendChild(st);
  window.txcApply=function(c){c=String(c||'').trim();if(!/^#[0-9a-fA-F]{6}$/.test(c))c='';var R=document.documentElement;if(!c){R.removeAttribute('data-txc');R.style.removeProperty('--txc')}else{R.setAttribute('data-txc','1');R.style.setProperty('--txc',c)}return c};
  var curC=LS.get('ns_txc','')||'',cols=[['','Automat'],['#F4F1EA','Crem'],['#FFFFFF','Alb'],['#FFE08A','Galben'],['#9BE7A8','Verde'],['#7FD4FF','Albastru']];txcApply(curC);
  var fTx=document.createElement('div');fTx.className='field';fTx.id='fTxc';fTx.innerHTML='<label>'+esc(TR('Culoare text'))+'</label><div id="txcRow"></div><div class="hint">'+esc(TR('Culoarea textului din notițe. Automat folosește culoarea temei.'))+'</div>';
  var trow=fTx.querySelector('#txcRow');function paintTx(c){[].forEach.call(trow.querySelectorAll('button'),function(b){b.classList.toggle('on',(b.dataset.c||'')===(c||''))});var inp=trow.querySelector('input');if(inp&&document.activeElement!==inp&&/^#[0-9a-fA-F]{6}$/.test(c||''))inp.value=c}
  cols.forEach(function(x){var b=document.createElement('button');b.type='button';b.dataset.c=x[0];if(x[0]){var i=document.createElement('i');i.style.background=x[0];b.appendChild(i);b.setAttribute('aria-label',TR(x[1]))}else b.textContent=TR(x[1]);b.addEventListener('click',function(){var v=txcApply(x[0]);LS.set('ns_txc',v);paintTx(v)});trow.appendChild(b)});
  var cin=document.createElement('input');cin.type='color';cin.setAttribute('aria-label',TR('Culoare text'));cin.value=/^#[0-9a-fA-F]{6}$/.test(curC)?curC:'#e6ebf1';cin.addEventListener('input',function(){var v=txcApply(cin.value);LS.set('ns_txc',v);paintTx(v)});trow.appendChild(cin);paintTx(curC);
  function dsub(k){return document.querySelector('#dsgn .dsub[data-k="'+k+'"]')}
  var font=$('fFont'),ssv=$('fSsv'),nrp=$('fNrp'),smg=$('fSmg'),bgk=$('fBgk'),bgD=dsub('bg');if(bgD&&bgk){var bb=bgD.querySelector('.dsb');if(bb)bb.appendChild(bgk)}
  var fine=dsub('fine');if(fine){var sp=fine.querySelector('.dsh>span');if(sp)sp.textContent=TR('Carduri')}
  var frag=document.createDocumentFragment();[font,ssv,nrp,smg].forEach(function(el){if(el)frag.appendChild(el)});['font','ssv'].forEach(function(k){var s=dsub(k);if(s)s.remove()});
  var bio=$('bioOn'),hold=document.createElement('div');hold.id='bioHold';hold.hidden=true;if(bio)hold.appendChild(bio);card.appendChild(hold);var fb=$('fBio');if(fb)fb.remove();
  var app=document.createElement('div');app.className='sec';app.id='secApp';app.textContent=TR('Aplicație');
  var appB=document.createElement('div');appB.id='appBox';[font,$('fAddPos'),nrp].forEach(function(el){if(el)appB.appendChild(el)});
  var hbF=document.createElement('div');hbF.className='field';hbF.id='fHideBrand';hbF.innerHTML='<label style="display:flex;align-items:center;justify-content:space-between;gap:12px"><span>'+esc(TR('Ascunde NOTIS din rândul de sus'))+'</span><input type="checkbox" id="hideBrandSw" style="width:26px;height:26px;accent-color:#2f6fb2"></label>';
  function hbApply(){document.body.classList.toggle('hidebrand',!!LS.get('ns_hidebrand',1));var s=$('hideBrandSw');if(s)s.checked=!!LS.get('ns_hidebrand',1)}
  if($('dsgn'))$('dsgn').appendChild(hbF);hbApply();
  hbF.addEventListener('change',function(e){LS.set('ns_hidebrand',e.target.checked?1:0);hbApply()});
  var aspect=$('dsgn')&&$('dsgn').previousElementSibling;if(aspect&&aspect.classList.contains('sec')){aspect.id='secAspect';aspect.textContent=TR('Aspect')}
  var uSec=document.createElement('div');uSec.className='sec';uSec.id='secUnlock';uSec.textContent=TR('Deblocare');
  var uBox=document.createElement('div');uBox.id='unlockBox';
  uBox.innerHTML='<div class="field"><div id="ulkWhenBox"><div id="ulkWhenLab">'+esc(TR('CÂND VREI SĂ ȚI SE CEARĂ DIN NOU PAROLA?'))+'</div><div id="ulkWhen" role="radiogroup" aria-label="'+esc(TR('CÂND VREI SĂ ȚI SE CEARĂ DIN NOU PAROLA?'))+'"><button type="button" data-w="session" role="radio">'+esc(TR('La închiderea aplicației'))+'</button><button type="button" data-w="exit" role="radio">'+esc(TR('Imediat'))+'</button></div><div class="hint" id="ulkWhenH"></div></div><div id="ulkMethBox" class="setbox"><div class="ulkpick" id="ulkPick" role="radiogroup" aria-label="'+esc(TR('Deblocare'))+'"><button type="button" data-m="pin" role="radio"><span class="em">📌</span><span>'+esc(TR('PIN'))+'</span></button><button type="button" data-m="bio" role="radio"><span class="em">🫆</span><span>'+esc(TR('Amprentă'))+'</span></button><button type="button" data-m="pat" role="radio"><span class="em"><i class="p9" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></i></span><span>'+esc(TR('9 puncte'))+'</span></button></div><div class="hint" id="ulkHint"></div><div id="ulkPatSet" hidden></div></div></div>';
  var hint=uBox.querySelector('#ulkHint'),whenH=uBox.querySelector('#ulkWhenH'),patSet=uBox.querySelector('#ulkPatSet'),pick=uBox.querySelector('#ulkPick'),when=uBox.querySelector('#ulkWhen');
  function bioOk(){try{return !!(window.NotisNative&&NotisNative.bioAvail&&NotisNative.bioAvail())}catch(_){return false}}
  function drawNew(){patSet.hidden=false;patSet.innerHTML='';hint.textContent=TR('Desenează modelul, câte puncte vrei. Apoi încă o dată, la fel.');var host=document.createElement('div');patSet.appendChild(host);var one='',board=patBoard(host,{onBad:function(m){hint.textContent=m},onDone:function(seq){if(!one){one=seq;hint.textContent=TR('Desenează din nou, la fel.');board.clear();return}if(seq!==one){one='';hint.textContent=TR('Nu se potrivește. Începe din nou.');board.clear();return}hint.textContent='…';patSave(seq).then(function(){ulkSet('pat');paintU()}).catch(function(){hint.textContent=TR('Nu s-a putut salva modelul')})}})}
  function pinNew(){patSet.hidden=false;patSet.innerHTML='<input id="ulkP1" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="'+esc(TR('PIN'))+'"><input id="ulkP2" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="'+esc(TR('Confirmă PIN-ul'))+'"><button type="button" class="btn" id="ulkPok">'+esc(TR('Salvează'))+'</button>';hint.textContent=TR('Alege PIN-ul. Se folosește la blocare și deblocare.');
   patSet.querySelector('#ulkPok').onclick=function(){var a=patSet.querySelector('#ulkP1').value.replace(/\D/g,''),b=patSet.querySelector('#ulkP2').value.replace(/\D/g,'');if(a.length<4){hint.textContent=TR('Minim 4 cifre');return}if(a!==b){hint.textContent=TR('PIN-urile nu se potrivesc');return}var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));lkDerive(a,salt).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode('notis-app'))}).then(function(ct){LS.set('ns_apppin',{n:a.length,salt:b64e(salt),iv:b64e(iv),ct:b64e(ct)});ulkSet('pin');paintU()}).catch(function(){hint.textContent=TR('Nu s-a putut salva PIN-ul')})}}
  function appPinHas(){var p=LS.get('ns_apppin',null);return !!(p&&p.ct)}
  function verifyPat(then){patSet.hidden=false;patSet.innerHTML='';hint.textContent=TR('O singură dată: desenează modelul actual.');var host=document.createElement('div');patSet.appendChild(host);patBoard(host,{onDone:function(seq){patCheck(seq).then(function(ok){if(!ok){hint.textContent=TR('Model greșit');return}then()})}})}
  function verifyPin(then){patSet.hidden=false;patSet.innerHTML='<input id="ulkPv" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="'+esc(TR('PIN-ul actual'))+'"><button type="button" class="btn" id="ulkPvOk">'+esc(TR('Confirmă'))+'</button>';hint.textContent=TR('O singură dată: introdu PIN-ul actual.');
   patSet.querySelector('#ulkPvOk').onclick=function(){var v=patSet.querySelector('#ulkPv').value.replace(/\D/g,''),L=LS.get('ns_apppin',null);if(!L){then();return}lkDerive(v,b64d(L.salt)).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(L.iv)},k,b64d(L.ct))}).then(function(buf){if(new TextDecoder().decode(buf)!=='notis-app'){hint.textContent=TR('PIN greșit');return}then()}).catch(function(){hint.textContent=TR('PIN greșit')})}}
  function patStatus(){patSet.hidden=false;patSet.innerHTML='<div class="hint">'+esc(TR('Model salvat. Se folosește peste tot.'))+'</div>'}
  function paintWhen(){var w=ulkSession()?'session':'exit';[].forEach.call(when.querySelectorAll('button'),function(b){var on=b.dataset.w===w;b.classList.toggle('on',on);b.setAttribute('aria-checked',on?'true':'false')});whenH.textContent=w==='session'?TR('Rămâne deblocat cât timp aplicația e deschisă.'):TR('Cere din nou de îndată ce ieși din zona blocată.');}
  function paintU(){var m=ulkMode();[].forEach.call(pick.querySelectorAll('button'),function(b){var on=b.dataset.m===m;b.classList.toggle('on',on);b.setAttribute('aria-checked',on?'true':'false')});paintWhen();
   if(m==='pin'){hint.textContent=appPinHas()?TR('PIN salvat. Se folosește la blocare și deblocare.'):TR('Alege PIN-ul. Se folosește la blocare și deblocare.');if(!appPinHas())pinNew();else{patSet.hidden=false;patSet.innerHTML='<div class="hint">'+esc(TR('PIN salvat.'))+'</div>'}}
   else if(m==='bio'){hint.textContent=TR('La deschidere apare doar semnul de amprentă.');patSet.hidden=true;patSet.innerHTML=''}
   else if(patHas()){hint.textContent=TR('Model salvat. Se folosește peste tot.');patStatus()}
   else{drawNew()}}
  pick.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var m=b.dataset.m;if(m==='bio'&&!bioOk()){hint.textContent=TR('Amprenta merge în aplicația Notis pentru Android.');return}
   function go(){[].forEach.call(pick.querySelectorAll('button'),function(x){var on=x.dataset.m===m;x.classList.toggle('on',on);x.setAttribute('aria-checked',on?'true':'false')});if(m==='pat'){drawNew();return}if(m==='pin'){pinNew();return}ulkSet('bio');paintU()}
   var cur=ulkMode();if(cur==='pat'&&patHas()&&m!=='pat'){verifyPat(go);return}if(cur==='pin'&&appPinHas()&&m!=='pin'){verifyPin(go);return}if(m==='pat'&&patHas()){verifyPat(function(){go()});return}if(m==='pin'&&appPinHas()){verifyPin(function(){pinNew()});return}go()});
  when.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;LS.set('ns_relock',b.dataset.w==='session'?'session':'exit');paintWhen()});
  function secBefore(el){var n=el;while(n&&n!==card){var p=n.previousElementSibling;while(p){if(p.classList&&p.classList.contains('sec')&&!p.classList.contains('secact'))return p;p=p.previousElementSibling}n=n.parentNode}return null}
  function take(sec){if(!sec)return[];var nodes=[sec],n=sec.nextSibling;while(n){if(n.nodeType===1&&(n.classList.contains('sec')||n.classList.contains('mrow')||(n.querySelector&&n.querySelector('.sec'))))break;nodes.push(n);n=n.nextSibling}return nodes}
  function put(nodes){nodes.forEach(function(n){anchor.parentNode.insertBefore(n,anchor)})}
  var tabs=$('secTabs'),widget=secBefore(tabs),voce=secBefore(widget),limba=secBefore(voce);
  var backup=$('bkGrp')?secBefore($('bkGrp')):null;
  var alarm=$('alsField')?secBefore($('alsField')):null;if(alarm)alarm.textContent=TR('Alarmă');
  var cum=$('bDemo')?secBefore($('bDemo')):null,priv=$('secPriv');
  var bkA=$('bkAuto');if(bkA)bkA.classList.remove('sec');
  var bLimba=take(limba),bVoce=take(voce),bWidget=take(widget),bTabs=take(tabs),bAspect=take(aspect),bBackup=take(backup),bAlarm=take(alarm),bCum=take(cum),bPriv=take(priv);
  var sc=document.createElement('div');sc.className='sec';sc.id='secScreen';sc.textContent=TR('Protecție ecran');var scB=document.createElement('div');if(ssv)scB.appendChild(ssv);
  var ab=document.createElement('div');ab.className='sec';ab.id='secAbout';ab.textContent=TR('Despre');var abB=document.createElement('div');abB.id='aboutBox';
  function into(nodes){nodes.forEach(function(n){abB.appendChild(n)})}
  if(cum){var demo=document.createElement('div');demo.className='setbox';demo.id='demoBox';bCum.forEach(function(n){if(n===cum){n.classList.remove('sec');n.classList.add('abh')}demo.appendChild(n)});abB.appendChild(demo)}
  var sh=document.createElement('div');sh.className='sec';sh.id='secShare';sh.textContent=TR('Share');var shB=document.createElement('div');shB.id='shareBox';
  ['shRowN','shBoxN','shRowJ','shBoxJ'].forEach(function(id){var n=$(id);if(n){n.classList.remove('sec');shB.appendChild(n)}});
  if($('fInstall'))abB.appendChild($('fInstall'));if($('secMsg'))abB.appendChild($('secMsg'));if($('ccBox'))abB.appendChild($('ccBox'));
  if(priv){var pb=document.createElement('div');pb.className='setbox';bPriv.forEach(function(n){if(n===priv){n.classList.remove('sec');n.classList.add('abh')}pb.appendChild(n)});abB.appendChild(pb)}
  if($('sVer'))abB.appendChild($('sVer'));if($('sVerUp'))abB.appendChild($('sVerUp'));
  [].forEach.call(abB.querySelectorAll('.sec'),function(s){s.classList.remove('sec')});
  put([app,appB]);put(bAspect);put(bTabs);put(bLimba);put(bVoce);put(bAlarm);put([uSec,uBox]);put(bBackup);put(bWidget);put([sc,scB]);put([sh,shB]);put([ab,abB]);
  var ns=card.querySelector('.nsx');if(ns)anchor.parentNode.insertBefore(ns,anchor);
  try{localStorage.removeItem('nt_secopen')}catch(_){}
  paintU();
  function bak(){var c=window.spCollect,a=window.spApply;if(!c||c._v275)return;window.spCollect=function(){var o=c.apply(this,arguments)||{};o.ns_unlock=LS.get('ns_unlock','pin');o.ns_relock=LS.get('ns_relock','session');o.ns_pat=LS.get('ns_pat',null);o.ns_patw=LS.get('ns_patw',{});o.ns_txc=LS.get('ns_txc','');return o};window.spCollect._v275=1;
   window.spApply=function(d){var r=a&&a.apply(this,arguments);try{if(d){if(d.ns_unlock)ulkSet(d.ns_unlock);if(d.ns_relock)LS.set('ns_relock',d.ns_relock);if(d.ns_pat)LS.set('ns_pat',d.ns_pat);if(d.ns_patw)LS.set('ns_patw',d.ns_patw);if('ns_txc' in d){LS.set('ns_txc',d.ns_txc||'');txcApply(d.ns_txc||'')}}}catch(_){}return r}}
  bak();if(!window.spCollect||!window.spCollect._v275)window.addEventListener('load',bak)}
 nsRegroup();
 (function(){
  var css=document.createElement('style');css.id='v291set';css.textContent=
   '#modal .card>.lbl,#modal .card>.lbl *{font-size:32px!important;font-weight:700!important;letter-spacing:.02em!important}'+
   '#modal .card>.lbl #sX{font-size:36px!important;font-weight:700!important;line-height:1!important;width:48px;height:48px}'+
   '#fFont>label:first-child{font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}'+
   '#fTxc,#fSmg,#fNorg,#fIco,#fFico,#fCdo,#fCbd,#fTst,#tbLock,#tbPinPick,#vipRow,'+
   '#dsgn .dsub[data-k="ts"],#dsgn .dsub[data-k="bg"],#dsgn .dsub[data-k="ico"],#dsgn .dsub[data-k="fine"],'+
   '#thRow .thc[data-th="vip"],#thRow .thc[data-th="jad"],#thRow .thc[data-th="navy"],#thRow .thc[data-th="pap"],#thRow .thc[data-th="cleo"],#thRow .thc[data-th="neon"]{display:none!important}'+
   '#ulkPatSet{display:flex;flex-direction:column;gap:8px;margin-top:8px}#ulkPatSet input{width:100%;box-sizing:border-box;min-height:44px;border-radius:12px;border:1px solid var(--line);background:rgba(var(--s1R),.35);color:inherit;font:inherit;font-size:18px;padding:8px 12px}'+
   '#modal .sect.open+.secb:has(#fVoices){display:grid!important;grid-template-columns:minmax(0,1fr) auto;gap:10px 8px;align-items:center}'+
   '#modal .secb:has(#fVoices) .field{margin:0;min-width:0;padding-top:0;padding-bottom:0}'+
   '#modal .secb:has(#fVoices) #fVoices{display:block!important;width:100%;grid-column:1 / -1}'+
   '#modal .secb:has(#fVoices) #fVoices>*:not(.vmain):not(.vll){display:none!important}'+
   '#modal .secb:has(#fVoices) .vll{display:flex!important;flex-direction:column;gap:6px;margin-top:8px}'+
   '#modal .secb:has(#fVoices) .vlr{display:flex!important;align-items:center;gap:8px;min-height:36px;font-family:Roboto,system-ui,sans-serif!important;font-size:13px!important;font-weight:500!important;letter-spacing:0!important;text-transform:none!important}'+
   '#noteTabs .ntab{font-size:16px!important}'+
   '#modal .secb:has(#fVoices) .vmain{position:relative;display:flex!important;align-items:center;width:100%;min-height:58px;box-sizing:border-box;padding:12px 42px 12px 14px;border:1px solid var(--line);border-radius:16px;background:rgba(var(--s1R),.4)}'+
   '#modal .secb:has(#fVoices) #sMainTx{display:block;font-family:Roboto,system-ui,sans-serif!important;font-size:13px!important;font-weight:500!important;line-height:1.35!important;letter-spacing:0!important;text-transform:none!important;white-space:normal!important}'+
   '#modal .secb:has(#fVoices) #sMainV{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px}'+
   '#modal .secb:has(#fVoices) .vmain::after{content:"";position:absolute;right:14px;top:50%;width:10px;height:10px;margin-top:-6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);opacity:.55;pointer-events:none}'+
   '#modal .secb:has(#fVoices) #fPiper,#modal .secb:has(#fVoices) #fTone,#modal .secb:has(#fVoices) #fVoice,#modal .secb:has(#fVoices) #fPitch,#modal .secb:has(#fVoices) .field:has(#sEngine){display:none!important}'+
   '#modal .secb:has(#fVoices) .field:has(#sRate){display:flex;align-items:center;gap:8px;grid-column:1}'+
   '#modal .secb:has(#fVoices) .field:has(#sRate) label{font-size:15px;white-space:nowrap;display:flex;gap:6px;align-items:center}'+
   '#modal .secb:has(#fVoices) #vRate{margin-left:4px}'+
   '#modal .secb:has(#fVoices) .field:has(#sRate) .hint{display:none!important}'+
   '#modal .secb:has(#fVoices) #sRate{flex:1;width:auto;min-width:70px}'+
   '#modal .secb:has(#fVoices) .field:has(#sTest){grid-column:2;width:auto}'+
   '#modal .secb:has(#fVoices) .field:has(#sTest) .btn{padding:8px 14px;min-height:40px;font-size:15px}'+
   '#abReset{display:inline-flex!important;align-self:flex-start;width:auto;box-sizing:border-box;margin:2px 0 8px;padding:1px 8px;border:0!important;border-radius:6px;background:#d32f2f!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font-family:Roboto,"Segoe UI",system-ui,sans-serif!important;font-size:17px!important;font-weight:400!important;letter-spacing:0!important;line-height:1.35!important;text-transform:none!important;cursor:pointer}#secAbout{flex-wrap:wrap!important}'+
   '#modal .sect.open+.secb,#modal #secAbout.open+#abReset+.secb,#modal #secAbout.open+.sechr+#abReset+.secb{border:1.5px solid var(--cyan);border-radius:16px;padding:4px;margin:4px 0 10px}'+
   '.setbox,#ulkMethBox,#bkGrp .ssec.open+.ssecb{border:1.5px solid var(--cyan);border-radius:14px;padding:8px;margin:3px 0 0}'+
   '#ulkWhenBox{margin:0!important;padding:8px!important}#sVerUp input{pointer-events:auto;position:relative;z-index:2}'+
   '#langPhone{display:inline-flex;margin:8px 0 2px;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer}'+
   '#biBox,#buyPill{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:22px;background:rgba(0,0,0,.45)}'+
   '#biBox .bic,#buyPill .bic{width:min(420px,100%);background:#fff;color:#1b2733;border-radius:18px;padding:16px 16px 14px;font-family:Roboto,system-ui,sans-serif}'+
   '#biBox p,#buyPill p{margin:0 0 8px;font-size:15px;line-height:1.35}'+
   '#biBox .en,#buyPill .en{opacity:.72;font-size:13px}'+
   '#buyPill .one{font-size:13px;font-weight:800;letter-spacing:.08em;color:#d32f2f;margin-bottom:6px}'+
   '#buyPill .pr{font-size:22px;font-weight:800;margin:0 0 8px}'+
   '#biBox .bir,#buyPill .bir{display:flex;gap:8px;margin-top:12px}'+
   '#biBox button,#buyPill button{flex:1;min-height:42px;border-radius:999px;border:0;font:inherit;font-size:14px;font-weight:700;cursor:pointer}'+
   '#biBox .go,#buyPill .go{background:#d32f2f;color:#fff}'+
   '#biBox .no,#buyPill .no{background:#e6e8ec;color:#1b2733}';
  document.head.appendChild(css);
  var fl=$('fFont')&&$('fFont').querySelector('label');if(fl)fl.textContent=TR('Font meniuri');
  var hint=$('tbHint');if(hint)hint.textContent=TR('Trage de ≡ ca să schimbi ordinea.');
  try{LS.set('ns_txc','');document.documentElement.removeAttribute('data-txc');document.documentElement.style.removeProperty('--txc')}catch(_){}
  try{LS.set('ns_sidemg',0);if(typeof smgApply==='function')smgApply()}catch(_){}
  try{LS.set('ns_norg',1);LS.set('ns_icos',160);if(typeof icoApply==='function')icoApply()}catch(_){}
  try{LS.set('ns_fico',140);if(typeof ficoApply==='function')ficoApply()}catch(_){}
  try{LS.set('ns_tabst','pill');if(typeof tstApply==='function')tstApply('pill')}catch(_){}
  try{LS.set('ns_cardop',100);if(typeof cdoApply==='function')cdoApply()}catch(_){}
  try{LS.set('ns_bg','none');if(typeof bgApply==='function')bgApply('none')}catch(_){}
  var drop={vip:1,jad:1,navy:1,pap:1,cleo:1,neon:1,lac:1},th=LS.get('ns_theme','color');
  if(drop[th]){try{LS.set('ns_theme','color');if(typeof thApply==='function')thApply('color')}catch(_){}}
  var lb=$('modal').querySelector('.card>.lbl');if(lb){var sp=lb.querySelector('span'),x=lb.querySelector('#sX');[sp,x].forEach(function(el){if(!el)return;el.style.setProperty('font-weight','700','important');el.style.setProperty('font-size',el===x?'36px':'32px','important')})}
 })();
 paint();if(LS.get('ns_autoupd',0)||LS.get('ns_upd_now',0))setTimeout(check,1200);else showIdle();
 try{var ap=sessionStorage.getItem('ns_apk_after');if(ap){sessionStorage.removeItem('ns_apk_after');setTimeout(function(){openApk(ap)},900)}}catch(_){}
 function showIdle(){vv.textContent=curLabel();abPut()}
 function ulkAsk(){if(LS.get('ns_unlock',''))return;if($('ulkAsk')||typeof ulkSet!=='function')return;
  var d=document.createElement('div');d.id='ulkAsk';d.className='modal show';
  d.innerHTML='<div class="card jvdlg" role="dialog"><div class="lbl"><span>'+esc(TR('Deblocare'))+'</span></div><p class="hint">'+esc(TR('Alege cum deschizi Notis. Poți schimba modul oricând din Setări, la Deblocare.'))+'</p><div class="ulkpick" id="ulkAskB"><button type="button" data-m="pin"><span class="em">📌</span><span>'+esc(TR('PIN'))+'</span></button><button type="button" data-m="bio"><span class="em">🫆</span><span>'+esc(TR('Amprentă'))+'</span></button><button type="button" data-m="pat"><span class="em"><i class="p9" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></i></span><span>'+esc(TR('9 puncte'))+'</span></button></div><div class="hint" id="ulkAskH"></div><div id="ulkAskP" hidden></div></div>';
  document.body.appendChild(d);
  function bioOk(){try{return !!(window.NotisNative&&NotisNative.bioAvail&&NotisNative.bioAvail())}catch(_){return false}}
  function done(){var n=$('ulkAsk');if(n)n.remove()}
  function draw(){var host=$('ulkAskP');host.hidden=false;host.innerHTML='';var msg=$('ulkAskH');msg.textContent=TR('Desenează modelul, câte puncte vrei. Apoi încă o dată, la fel.');var box=document.createElement('div');host.appendChild(box);var one='',board=patBoard(box,{onBad:function(m){msg.textContent=m},onDone:function(seq){if(!one){one=seq;msg.textContent=TR('Desenează din nou, la fel.');board.clear();return}if(seq!==one){one='';msg.textContent=TR('Nu se potrivește. Începe din nou.');board.clear();return}msg.textContent='…';patSave(seq).then(function(){ulkSet('pat');done()}).catch(function(){msg.textContent=TR('Nu s-a putut salva modelul')})}})}
  $('ulkAskB').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var m=b.dataset.m;if(m==='bio'&&!bioOk()){$('ulkAskH').textContent=TR('Amprenta merge în aplicația Notis pentru Android.');return}if(m==='pat'){draw();return}ulkSet(m);done()})}
 setTimeout(ulkAsk,700);
})();
(function(){
 function paid(){try{var q=JSON.parse(localStorage.getItem('ns_super')||'null');if(q&&(!q.exp||q.exp>Date.now()))return true}catch(_){}try{if(localStorage.getItem('ns_crsec'))return true}catch(_){}return false}
 function box(id,html){var old=document.getElementById(id);if(old)old.remove();var d=document.createElement('div');d.id=id;d.innerHTML='<div class="bic">'+html+'</div>';document.body.appendChild(d);return d}
 function offer(){if(document.getElementById('buyPill'))return;var d=box('buyPill','<p>Aplicația rămâne gratis.</p><p><b>ONE TIME ONLY</b><br>50 lei · 11 $ · 3 700 Ft</p><p class="en">All current features and future updates, once. Google Play shows your currency.</p><div class="bir"><button type="button" class="no" id="buyNo">Închide</button></div>');d.querySelector('#buyNo').onclick=function(){d.remove()}}
 window.notisPaid=paid;window.notisOffer=offer;
 document.addEventListener('click',function(e){if(paid())return;var b=e.target.closest&&e.target.closest('.pwadd,[data-m="complete"],[data-c="add"]');if(!b)return;e.preventDefault();e.stopPropagation();offer()},true);
 var field=$('sLang')&&$('sLang').parentNode;
 if(field&&!$('langPhone')){var lb=document.createElement('button');lb.type='button';lb.id='langPhone';lb.textContent='Limba telefonului';field.appendChild(lb);
  lb.onclick=function(){if(window.notisLangAsk)notisLangAsk('auto')}}
 window.notisResetAsk=function(){var m=$('cfModal');if(!m)return;var tx=m.querySelector('.cftxt'),ok=$('cfOk'),no=$('cfNo');var t0=tx.textContent,o0=ok.textContent,n0=no.textContent,d0=no.style.display,step=0,arm=0;m.style.zIndex='80';
 function restore(){tx.textContent=t0;ok.textContent=o0;no.textContent=n0;no.style.display=d0;m.style.zIndex='';jvClose('cfModal')}
 function finish(){try{localStorage.removeItem('notis_lang')}catch(_){}try{LS.set('ns_theme','color');LS.set('ns_font','oslight');LS.set('ns_txc','');LS.set('ns_thshade',0);LS.set('ns_bg','none');LS.set('ns_relock','session')}catch(_){}tx.textContent=TR('Gata. Backup salvat. Setările sunt ca la început. Datele tale sunt aici.');ok.textContent='OK';no.style.display='none';ok.onclick=function(){location.reload()}}
 tx.textContent=TR('Fac un backup. Limba, tema și fontul revin ca la început. Datele rămân și le poți pune înapoi din Backup.');ok.textContent='RESET';no.textContent=TR('Anulează');no.style.display='';
 ok.onclick=function(e){if(e){e.preventDefault();e.stopPropagation()}if(Date.now()<arm)return;if(step===0){step=1;arm=Date.now()+700;tx.textContent=TR('Sigur ai vrut să dai RESET?');ok.textContent=TR('Da');no.textContent=TR('Nu');return}
  arm=Date.now()+999999;ok.disabled=true;var after=function(id){try{if(id)localStorage.setItem('ns_reset_bk',id);localStorage.setItem('ns_reset_offer','1')}catch(_){}finish()};
  if(typeof abNow==='function')abNow('reset').then(function(rec){after(rec&&rec.id)}).catch(function(){after('')});else after('')};
 no.onclick=function(e){if(e){e.preventDefault();e.stopPropagation()}restore()};m.classList.add('show')};
 window.notisTopOk=function(kind){if(kind!=='crm'&&kind!=='util')return true;try{if(localStorage.getItem('ns_crsec')||localStorage.getItem('ns_top')==='1')return true}catch(_){}var t=0;try{t=+localStorage.getItem('ns_top_at')||0}catch(_){}if(!t){try{localStorage.setItem('ns_top_at',String(Date.now()))}catch(_){}return true}return Date.now()-t<90*86400000};
 window.notisTopAsk=function(){var m=$('cfModal');if(!m)return;var tx=m.querySelector('.cftxt'),ok=$('cfOk'),no=$('cfNo');var t0=tx.textContent,o0=ok.textContent,n0=no.textContent;m.style.zIndex='80';
 function restore(){tx.textContent=t0;ok.textContent=o0;no.textContent=n0;m.style.zIndex='';jvClose('cfModal')}
 tx.textContent='CRM și Plățile au fost gratis 3 luni. Le păstrezi o singură dată: 200 lei · 40 $ · 13 815 Ft. Înainte poți salva un backup. Datele rămân pe telefon, dar părțile acestea se închid până la plată.';ok.textContent='Salvează backup';no.textContent='Închide';
 ok.onclick=function(){try{if(typeof bkCreate==='function')bkCreate()}catch(_){}restore()};no.onclick=restore;m.classList.add('show')};
})();
try{renderNotes()}catch(_){}

