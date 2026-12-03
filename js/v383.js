/* Notis v383: + → Microfon. Dictate or record on the open page.
   A dictation becomes a normal note (vd) with a thin red frame: title + at most 2 body lines, actions under the frame.
   A recording (vr) keeps the player inside the same frame, with the same actions. */
'use strict';
(function(){
var VP=null,VPA=null;
function audOf(n){var a=(n.blocks||[]).filter(function(x){return x&&x.t==='aud'});return a[0]||null}
function splitTx(t){t=String(t||'').replace(/^\s+|\s+$/g,'');if(!t)return{ti:'',bd:''};var nl=t.indexOf('\n');if(nl>=0)return{ti:t.slice(0,nl).trim(),bd:t.slice(nl+1).trim()};var m=t.match(/^(.{6,90}?[.!?…])\s+([\s\S]+)$/);if(m)return{ti:m[1].trim(),bd:m[2].trim()};return{ti:t,bd:''}}
function actRow(){return '<div class="nvacts"><button type="button" data-nv="ed">'+esc(TR('Editează'))+'</button><button type="button" data-nv="dl">'+esc(TR('Descarcă'))+'</button><button type="button" data-nv="sh">Share</button><button type="button" data-nv="del">'+esc(TR('Șterge'))+'</button></div>'}
window.vpRow=function(n,srch){if(!n||n.del||srch||(typeof nTrash!=='undefined'&&nTrash)||(!n.vd&&!n.vr))return null;
 if(n.vd){var s=splitTx(n.text),inner=s.bd?'<div class="nvti">'+esc(s.ti)+'</div><div class="nvbd">'+esc(s.bd)+'</div>':'<div class="nvall">'+esc(s.ti||TR('Dictare'))+'</div>';return '<li class="note nvoice nvdict" data-id="'+esc(n.id)+'"><div class="nvbox">'+inner+'<span class="nvmark" aria-label="'+esc(TR('Dictare'))+'">🎤</span></div>'+actRow()+'</li>'}
 var b=audOf(n);if(!b)return null;
 return '<li class="note nvoice nvrec" data-id="'+esc(n.id)+'"><div class="nvbox"><div class="nba" data-b="'+esc(b.id)+'"><button type="button" class="abt" data-nv="play" aria-label="'+esc(TR('Redă / pauză'))+'"><i></i></button><div class="aban"><div class="abtop"><span class="abn ux">'+esc(b.nm||TR('Înregistrare'))+'</span><span class="atm">'+recFmt(b.dur||0)+'</span></div><div class="abar" data-nv="seek"><i></i></div></div></div><span class="nvmark" aria-label="'+esc(TR('Înregistrare'))+'">⏺</span></div>'+actRow()+'</li>'}
function vpHtml(){var lab=VP.mode==='rec'?TR('Înregistrează'):TR('Dictează'),sec=VP.t0?recFmt((Date.now()-VP.t0)/1000):'0:00';
 return '<div class="vlbox'+(VP.on?' on':'')+'"><div class="vlrow"><span class="vltm">'+sec+'</span><span class="vlmode">'+esc(lab)+'</span><button type="button" class="vlstop" data-vp="stop" aria-label="'+esc(TR('Oprește'))+'"></button></div><div class="vllive" id="vpTx">'+esc(VP.tx||TR('Vorbește acum…'))+'</div><div class="vlsw"><button type="button" data-vp="dict"'+(VP.mode!=='rec'?' class="on"':'')+'>'+esc(TR('Dictează'))+'</button><button type="button" data-vp="rec"'+(VP.mode==='rec'?' class="on"':'')+'>'+esc(TR('Înregistrează'))+'</button></div></div>'}
function vpPaint(){var tx=$('vpTx');if(tx&&VP){tx.textContent=VP.tx||TR('Vorbește acum…');tx.scrollTop=tx.scrollHeight}var tm=document.querySelector('#vpLive .vltm');if(tm&&VP&&VP.t0)tm.textContent=recFmt((Date.now()-VP.t0)/1000)}
function vpMount(){if(!VP)return;var ul=$('notesList');if(!ul)return;var el=$('vpLive');if(!el){el=document.createElement('li');el.id='vpLive';el.className='vlive'}if(el.parentNode!==ul)ul.insertBefore(el,ul.firstChild);if(el.dataset.mode!==VP.mode){el.innerHTML=vpHtml();el.dataset.mode=VP.mode}vpPaint();try{el.scrollIntoView({block:'nearest'})}catch(_){}}
function vpSttStop(){if(!VP)return;VP.stx=0;if(VP.rc){try{VP.rc.onend=null;VP.rc.stop()}catch(_){ }VP.rc=null}try{if(window.NotisNative&&NotisNative.sttStop)NotisNative.sttStop()}catch(_){}if(VP._stt){window.__stt=VP._stt;VP._stt=null}}
function vpHear(t){if(!VP)return;t=recCap(String(t||'').trim());if(!t)return;VP.heard=Date.now();VP.tx=t;vpPaint()}
function vpStt(){if(!VP)return;vpSttStop();VP.stx=1;VP.heard=Date.now();
 if(window.NotisNative&&NotisNative.sttStart){VP._stt=window.__stt;window.__stt=function(k,t){if(!VP||!VP.stx)return;if(k==='part'||k==='final')vpHear(t);if((k==='end'||k==='err')&&VP&&VP.stx){try{NotisNative.sttStart(dictLang())}catch(_){}}};try{var r=NotisNative.sttStart(dictLang());if(r==='ok'||r==='perm')return}catch(_){}if(VP._stt){window.__stt=VP._stt;VP._stt=null}}
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){if(VP.mode!=='rec')toast(TR('Dictarea nu e disponibilă pe acest telefon'));return}
 try{var rc=new SR();rc.lang=dictLang();rc.continuous=true;rc.interimResults=true;rc.onresult=function(ev){var s='';for(var i=0;i<ev.results.length;i++)s+=(s?' ':'')+ev.results[i][0].transcript;vpHear(s)};rc.onerror=function(ev){if(ev.error==='not-allowed')toast(TR('Fără acces la microfon'))};rc.onend=function(){if(VP&&VP.rc===rc&&VP.stx){try{rc.start()}catch(_){}}};rc.start();VP.rc=rc}catch(_){if(VP&&VP.mode!=='rec')toast(TR('Dictarea nu a mers'))}}
function vpRecNative(){var N=typeof recNat==='function'?recNat():null;if(!N||!VP){toast(TR('Microfonul nu este disponibil'));return}var r='';try{r=N.recStart()}catch(e){r='err'}if(r==='perm'){window.__recPerm=function(ok){window.__recPerm=null;if(ok&&VP&&VP.mode==='rec')vpRecNative();else toast(TR('Fără acces la microfon'))};return}if(r!=='ok'){toast(TR('Microfonul nu este disponibil'));return}VP.nat=N}
function vpRecStart(){if(!VP)return;var mt=typeof recMime==='function'?recMime():null;
 if(mt!==null&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){if(!VP||VP.mode!=='rec'){st.getTracks().forEach(function(t){t.stop()});return}var mr;try{mr=mt?new MediaRecorder(st,{mimeType:mt}):new MediaRecorder(st)}catch(_){st.getTracks().forEach(function(t){t.stop()});vpRecNative();return}var ch=[];VP.st=st;VP.mr=mr;VP.ch=ch;mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};try{mr.start(500)}catch(_){}}).catch(function(e){var n=e&&e.name||'';if(n==='NotAllowedError'||n==='SecurityError'||n==='PermissionDeniedError')toast(TR('Fără acces la microfon'));else vpRecNative()});return}
 vpRecNative()}
function vpTakeRec(keep,done){var V=VP;if(!V){done(null);return}var mr=V.mr,st=V.st,ch=V.ch||[],t0=V.t0||Date.now(),tx=V.tx||'',nat=V.nat;V.mr=null;V.st=null;V.ch=null;V.nat=null;
 if(mr&&mr.state==='recording'){mr.onstop=function(){try{if(st)st.getTracks().forEach(function(t){t.stop()})}catch(_){}if(keep&&ch.length)done(new Blob(ch,{type:(mr.mimeType||'audio/webm').split(';')[0]}),(Date.now()-t0)/1000,tx);else done(null)};try{mr.stop()}catch(_){done(null)}return}
 try{if(st)st.getTracks().forEach(function(t){t.stop()})}catch(_){}
 if(nat){var b64='';try{b64=keep?nat.recStop():(nat.recCancel(),'')}catch(_){}if(keep&&b64&&b64.indexOf('err:')!==0){try{var bin=atob(b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);done(new Blob([u],{type:'audio/mp4'}),(Date.now()-t0)/1000,tx);return}catch(_){}}done(null);return}
 done(null)}
function vpSaveDict(tx){tx=recCap(String(tx||'').trim());if(!tx){toast(TR('Nu am auzit nimic'));return}var s=splitTx(tx),now=new Date().toISOString();
 var n={id:ntUid(),vd:1,text:s.bd?(s.ti+'\n'+s.bd):s.ti,tab:noteTab,ts:now,createdAt:now,updatedAt:now};if(typeof nFolder!=='undefined'&&nFolder)n.fd=nFolder;notes.push(n);try{nPlaceNew(n)}catch(_){}saveNotes();renderNotes()}
function vpSaveRec(blob,dur,tx){if(!blob){toast(TR('Nu am putut salva înregistrarea'));return}var now=new Date().toISOString(),id=ntUid(),aid='a'+ntUid(),bid=bUid(),nm=fDate(new Date(),1);
 blob.arrayBuffer().then(function(buf){return phPut({id:aid,note:id,ts:Date.now(),buf:buf,k:'a',mt:blob.type||'audio/webm',dur:Math.round(dur||0)})}).then(function(){
  tx=recCap(String(tx||'').trim());var blocks=[{id:bid,t:'aud',a:aid,dur:Math.round(dur||0),nm:nm,mt:blob.type||'audio/webm'}];if(tx)blocks.push({id:bUid(),t:'rtx',v:tx,aud:bid});
  var n={id:id,type:'mix',vr:1,text:tx||nm,blocks:blocks,tab:noteTab,ts:now,createdAt:now,updatedAt:now};if(typeof nFolder!=='undefined'&&nFolder)n.fd=nFolder;notes.push(n);try{nPlaceNew(n)}catch(_){}saveNotes();renderNotes();toast(TR('Înregistrare salvată'))
 }).catch(function(){toast(TR('Nu am putut salva înregistrarea'))})}
function vpClear(){var el=$('vpLive');if(el)el.remove()}
function vpStop(keep){var V=VP;if(!V)return;clearInterval(V.iv);var mode=V.mode,tx=V.tx;
 if(mode==='rec'){vpTakeRec(!!keep,function(blob,dur,t2){vpSttStop();VP=null;vpClear();if(!keep)return;if(blob)vpSaveRec(blob,dur,t2||tx);else if(String(tx||'').trim())vpSaveDict(tx);else toast(TR('Nu am auzit nimic'))});return}
 vpSttStop();VP=null;vpClear();if(keep)vpSaveDict(tx)}
function vpMode(mode){if(!VP||VP.mode===mode)return;if(VP.mode==='rec')vpTakeRec(false,function(){});VP.mode=mode;VP.t0=Date.now();VP.heard=Date.now();var el=$('vpLive');if(el)el.dataset.mode='';vpMount();if(mode==='rec'){vpStt();vpRecStart()}else vpStt()}
function vpTick(){if(!VP||!VP.on)return;var s=VP.t0?(Date.now()-VP.t0)/1000:0;vpPaint();if(s>=600){vpStop(true);return}if(VP.mode!=='rec'&&Date.now()-(VP.heard||0)>30000)vpStop(true)}
window.vpStart=function(mode){try{if(typeof dict!=='undefined'&&dict.on&&typeof dictStop==='function')dictStop()}catch(_){}try{if(typeof stopSpeaking==='function')stopSpeaking()}catch(_){}try{if(typeof QR!=='undefined'&&QR&&typeof qrStop==='function')qrStop(true)}catch(_){}try{if(typeof auStop==='function')auStop()}catch(_){}
 if(VP){vpStop(true);return}mode=mode==='rec'?'rec':'dict';VP={mode:mode,on:1,tx:'',t0:Date.now(),heard:Date.now(),stx:0};vpMount();if(mode==='rec'){vpStt();vpRecStart()}else vpStt();clearInterval(VP.iv);VP.iv=setInterval(vpTick,250);toast(TR('Vorbește acum…'))};
window.vpReadPage=function(){if(typeof speaking!=='undefined'&&speaking&&speakKey==='notepage'){stopSpeaking();return}if(VP)vpStop(false);
 var rows=document.querySelectorAll('#notesList > li'),segs=[],tab=typeof findNT==='function'?findNT(noteTab):null;
 if(tab&&tab.name)segs.push(prepSeg(null,String(tab.name)));
 rows.forEach(function(li){if(li.id==='vpLive')return;
  if(li.classList.contains('nsep')){var p=li.querySelector('.sepp'),tx=p?p.textContent.trim():'';if(tx)segs.push(prepSeg(p,tx));return}
  if(li.classList.contains('nfo')){var nm=li.querySelector('.t');if(nm&&nm.textContent.trim())segs.push(prepSeg(nm,nm.textContent.trim()));return}
  var id=li.getAttribute('data-id'),n=id&&typeof findN==='function'?findN(id):null;if(!n||(n.lock&&!n._key))return;var text='';
  if(n.type==='check'){var items=(n.items||[]).filter(function(x){return String(x.text||'').trim()});text=(n.title?String(n.title).trim()+'. ':'')+items.map(function(x){return String(x.text).trim()}).join('. ')}
  else text=String(n.text||'').trim();
  if(!text)return;if(text.length>700)text=text.slice(0,700);segs.push(prepSeg(li,text))});
 if(segs.length<2&&!(rows.length)){toast(TR('Lista e goală.'));return}if(!segs.length){toast(TR('Lista e goală.'));return}speak(segs,'notepage')};
var _rn=renderNotes;renderNotes=function(){var r=_rn.apply(this,arguments);if(VP)vpMount();return r};
function ask(txt,yes){var m=$('cfModal'),cf=m.querySelector('.cftxt'),t0=cf.textContent,ok=$('cfOk'),no=$('cfNo'),o0=ok.textContent,n0=no.textContent;cf.textContent=txt;ok.textContent=TR('Da');no.textContent=TR('Nu');var back=function(){cf.textContent=t0;ok.textContent=o0;no.textContent=n0};ok.onclick=function(){jvClose('cfModal');back();yes()};no.onclick=function(){jvClose('cfModal');back()};m.classList.add('show')}
function vpTrash(n,txt){ask(txt,function(){n.del=new Date().toISOString();n.delTab=n.tab;if(VPA&&VPA.id===n.id)vpAStop();saveNotes();renderNotes();toast(TR('Mutată în coș'))})}
function dlBlob(name,blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800)}
function shareText(n){var t=n.text||'';try{if(window.NotisNative&&NotisNative.shareText){NotisNative.shareText(t,'Notis');return}}catch(_){}if(navigator.share){navigator.share({title:TR('Dictare'),text:t}).catch(function(){});return}try{if(navigator.clipboard)navigator.clipboard.writeText(t)}catch(_){}toast(TR('Link copiat'))}
function blobOf(n,b){return phGet(b.a).then(function(rec){if(!rec||!rec.buf)throw new Error('missing');return phBlob(n,rec)})}
function shareAud(n,b){blobOf(n,b).then(function(blob){var ext=/mp4|m4a|aac/.test(blob.type)?'m4a':/ogg/.test(blob.type)?'ogg':'webm',nm=(b.nm||'rec').replace(/[^\w .-]+/g,'_')+'.'+ext;
 try{var f=new File([blob],nm,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f],title:b.nm||'Notis'}).catch(function(){})}catch(_){}
 if(window.NotisNative&&NotisNative.shareAudio)return blob.arrayBuffer().then(function(buf){try{NotisNative.shareAudio(phAb2b64(buf),ext,b.nm||'')}catch(_){toast(TR('Nu am putut salva înregistrarea'))}});
 dlBlob(nm,blob)}).catch(function(){toast(TR('Înregistrarea lipsește'))})}
function vpAStop(){if(!VPA)return;try{VPA.a.pause()}catch(_){}try{URL.revokeObjectURL(VPA.u)}catch(_){}var w=document.querySelector('#notesList .nvoice[data-id="'+VPA.id+'"] .nba');if(w)w.classList.remove('play');VPA=null}
function vpPlay(n,ratio){var b=audOf(n);if(!b)return;var w=function(){return document.querySelector('#notesList .nvoice[data-id="'+n.id+'"] .nba')};
 function jump(a,p){if(p==null)return;var d=(a.duration&&isFinite(a.duration)&&a.duration>0)?a.duration:(b.dur||0);if(!(d>0))return;var t=Math.max(0,Math.min(Math.max(0,d-0.05),p*d));try{a.currentTime=t}catch(_){}}
 if(VPA&&VPA.id===n.id){var e0=w();if(ratio==null){if(VPA.a.paused){VPA.a.play();e0&&e0.classList.add('play')}else{VPA.a.pause();e0&&e0.classList.remove('play')}return}jump(VPA.a,ratio);e0&&e0.classList.add('play');return}
 vpAStop();try{auStop()}catch(_){}try{if(typeof qrPStop==='function')qrPStop()}catch(_){}
 blobOf(n,b).then(function(blob){var u=URL.createObjectURL(blob),a=new Audio(u);a.preload='auto';VPA={id:n.id,a:a,u:u};var e=w();if(e)e.classList.add('play');
  a.ontimeupdate=function(){if(VPHold)return;var e=w();if(!e)return;var d=(a.duration&&isFinite(a.duration)&&a.duration>0)?a.duration:(b.dur||1);var i=e.querySelector('.abar i');if(i)i.style.width=Math.min(100,(a.currentTime/d)*100)+'%';var tm=e.querySelector('.atm');if(tm)tm.textContent=recFmt(a.currentTime)+' / '+recFmt(b.dur||d)};
  a.onended=function(){var e=w();if(e){e.classList.remove('play');var i=e.querySelector('.abar i');if(i)i.style.width='0';var tm=e.querySelector('.atm');if(tm)tm.textContent=recFmt(b.dur||0)}vpAStop()};
  if(ratio!=null)a.addEventListener('playing',function once(){a.removeEventListener('playing',once);jump(a,ratio)});
  var p=a.play();if(p&&p.catch)p.catch(function(){})}).catch(function(){toast(TR('Înregistrarea lipsește'))})}
var VPHold=null;
document.addEventListener('click',function(e){var live=e.target.closest&&e.target.closest('#vpLive');if(live){var p=e.target.closest('[data-vp]');if(!p)return;e.preventDefault();e.stopPropagation();if(p.dataset.vp==='stop')vpStop(true);else vpMode(p.dataset.vp);return}
 var li=e.target.closest&&e.target.closest('#notesList .nvoice');if(!li)return;if(e.target.closest('.abar')){e.preventDefault();e.stopPropagation();return}var btn=e.target.closest('[data-nv]');e.preventDefault();e.stopPropagation();var n=findN(li.dataset.id);if(!n)return;var k=btn?btn.dataset.nv:'open';
 if(k==='play'){vpPlay(n);return}if(k==='seek')return;
 if(k==='open'||k==='ed'){fullOpen(n.id);return}
 if(k==='dl'){if(n.vr){var b=audOf(n);if(b)blobOf(n,b).then(function(blob){dlBlob((b.nm||'rec').replace(/[^\w .-]+/g,'_')+'.'+(/mp4|m4a/.test(blob.type)?'m4a':'webm'),blob)}).catch(function(){toast(TR('Înregistrarea lipsește'))})}else dlBlob('notis.txt',new Blob([n.text||''],{type:'text/plain'}));return}
 if(k==='sh'){if(n.vr){var b2=audOf(n);if(b2)shareAud(n,b2)}else shareText(n);return}
 if(k==='del')vpTrash(n,n.vr?TR('Ștergi înregistrarea?'):TR('Ștergi observația?'))},true);
document.addEventListener('pointerdown',function(e){var bar=e.target.closest&&e.target.closest('#notesList .nvoice .abar');if(!bar)return;var li=bar.closest('.nvoice');if(!li)return;e.preventDefault();e.stopPropagation();VPHold=li.dataset.id;try{bar.setPointerCapture(e.pointerId)}catch(_){}var n=findN(li.dataset.id);if(!n)return;var rect=bar.getBoundingClientRect(),p=rect.width?Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width)):0;var i=bar.querySelector('i');if(i)i.style.width=(p*100)+'%';bar._p=p},true);
document.addEventListener('pointermove',function(e){if(!VPHold)return;var bar=document.querySelector('#notesList .nvoice[data-id="'+VPHold+'"] .abar');if(!bar)return;var rect=bar.getBoundingClientRect(),p=rect.width?Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width)):0;var i=bar.querySelector('i');if(i)i.style.width=(p*100)+'%';bar._p=p},true);
function vpUp(){if(!VPHold)return;var id=VPHold,bar=document.querySelector('#notesList .nvoice[data-id="'+id+'"] .abar');VPHold=null;var n=findN(id);if(n&&bar)vpPlay(n,bar._p||0)}
document.addEventListener('pointerup',vpUp,true);document.addEventListener('pointercancel',function(){VPHold=null},true);
document.addEventListener('visibilitychange',function(){if(document.hidden&&VP)vpStop(true)});
window.vpPageAct=function(a){try{if(VP)vpStop(false)}catch(_){}try{if(window.NotisNative&&NotisNative.sttStop)NotisNative.sttStop()}catch(_){}
 if(a==='rd'){if($('noteFull')&&$('noteFull').classList.contains('show')&&typeof noteRead==='function')noteRead();else if(window.vpReadPage)vpReadPage();return}
 if(a==='dc'){if($('noteFull')&&$('noteFull').classList.contains('show')){if(typeof dictStart==='function')dictStart();return}if(typeof fullNew==='function')fullNew();setTimeout(function(){if(typeof dictStart==='function')dictStart()},80);return}
 if(a==='rc'){window.__recStay=!($('noteFull')&&$('noteFull').classList.contains('show'));if(typeof recOpen==='function')recOpen()}};
window.vpPageMenu=function(anchor){var old=document.getElementById('vcMenu');if(old)old.remove();var m=document.createElement('div');m.id='vcMenu';
 m.innerHTML='<button type="button" class="vci" data-vc="read"><span>'+esc(TR('Citire'))+'</span><span class="vico vemo" aria-hidden="true">🔊</span></button><div class="vcs"></div><button type="button" class="vci" data-vc="dict"><span>'+esc(TR('Dictare'))+'</span><span class="vico vemo" aria-hidden="true">🗣️</span></button><div class="vcs"></div><button type="button" class="vci" data-vc="rec"><span>'+esc(TR('Înregistrare'))+'</span><span class="vico vemo" aria-hidden="true">🔴</span></button>';
 document.body.appendChild(m);var r=anchor.getBoundingClientRect();m.style.left=Math.max(8,Math.min(window.innerWidth-m.offsetWidth-8,r.right-m.offsetWidth))+'px';m.style.bottom=(window.innerHeight-r.top+8)+'px';try{if(!history.state||!history.state.lp)history.pushState({lp:1},'')}catch(e){}
 m.onclick=function(ev){var b=ev.target.closest('[data-vc]');if(!b)return;var k=b.dataset.vc;vcShut(m);vpPageAct(k==='read'?'rd':k==='dict'?'dc':'rc')};
 setTimeout(function(){document.addEventListener('pointerdown',function x(e){if(!m.parentNode){document.removeEventListener('pointerdown',x,true);return}if(!e.target.closest||!e.target.closest('#vcMenu')){vcShut(m);document.removeEventListener('pointerdown',x,true)}},true)},0)};
function vcShut(m){if(m&&m.parentNode)m.remove();if(history.state&&history.state.lp){nIgnorePop=true;try{history.back()}catch(e){nIgnorePop=false}}}
try{var _lc=lpClose;lpClose=function(){var b=$('lpBox');if(b)b.classList.remove('vpc');return _lc.apply(this,arguments)}}catch(_){}
if(typeof DEMO!=='undefined'&&DEMO&&typeof notes!=='undefined'&&!notes.some(function(n){return n.id==='vpdemo'})){var now=new Date().toISOString(),tb=typeof findNT==='function'&&findNT(noteTab),tab=tb&&!tb.kind?noteTab:'d';
 var tx=TR('Dictare')+'\n'+TR('Prima linie este titlul.')+'\n'+TR('Încă un rând din textul dictat.');
 var dn={id:'vpdemo',vd:1,text:tx,tab:tab,ts:now,createdAt:now,updatedAt:now};notes.push(dn);try{nPlaceNew(dn)}catch(_){}try{saveNotes(true)}catch(_){}try{renderNotes()}catch(_){}}
})();
