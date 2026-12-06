/* Link 🔗 — hold a tab or a note for 3s, tap the other, then 🔗 switches between them. */
(function(){
'use strict';
var KEY='ns_links',armAt=0;
function kOf(o){return o&&o.k&&o.id?o.k+':'+o.id:''}
function load(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(function(x){return x&&x.a&&x.b&&kOf(x.a)&&kOf(x.b)}):[]}catch(_){return []}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(_){}}
function peer(o){var k=kOf(o),L=load(),i;for(i=0;i<L.length;i++){if(kOf(L[i].a)===k)return L[i].b;if(kOf(L[i].b)===k)return L[i].a}return null}
function drop(o){var k=kOf(o);save(load().filter(function(x){return kOf(x.a)!==k&&kOf(x.b)!==k}))}
function css(){if(document.getElementById('lnkCss'))return;var s=document.createElement('style');s.id='lnkCss';s.textContent='#noteTabs .ntab .nlnk{font-style:normal;margin-left:4px;font-size:12px;pointer-events:auto}#notesList .note .nlnk{flex:none;border:0;background:transparent;font:inherit;font-size:16px;line-height:1;padding:2px 4px;cursor:pointer}#lnkJump{position:fixed;z-index:46;right:18px;bottom:92px;width:48px;height:48px;border-radius:50%;border:1px solid rgba(127,127,127,.4);background:var(--s1,#1c2430);color:inherit;font-size:22px;box-shadow:0 6px 18px rgba(0,0,0,.28)}#noteTabs .ntab.lnkw{box-shadow:0 0 0 2px var(--cyan,#3fd8ff)}#notesList .note.lnkw{box-shadow:inset 3px 0 0 var(--cyan,#3fd8ff)}';document.head.appendChild(s)}
function paint(){css();document.querySelectorAll('.nlnk').forEach(function(e){if(e.id!=='lnkJump')e.remove()});document.querySelectorAll('.lnkw').forEach(function(e){e.classList.remove('lnkw')});
 var from=window.__lnkFrom,box=$('noteTabs');
 if(box){[].forEach.call(box.querySelectorAll('.ntab[data-id]'),function(b){var id=b.dataset.id;if(from&&from.k==='t'&&from.id===id)b.classList.add('lnkw');if(!peer({k:'t',id:id}))return;var i=document.createElement('i');i.className='nlnk';i.dataset.lk='t:'+id;i.textContent='🔗';i.setAttribute('aria-label','🔗');b.appendChild(i)})}
 document.querySelectorAll('#notesList .note[data-id]').forEach(function(li){var id=li.dataset.id;if(from&&from.k==='n'&&from.id===id)li.classList.add('lnkw');if(!peer({k:'n',id:id}))return;var bt=document.createElement('button');bt.type='button';bt.className='nlnk';bt.dataset.lk='n:'+id;bt.textContent='🔗';bt.setAttribute('aria-label','🔗');li.appendChild(bt)});
 var open=$('noteFull')&&$('noteFull').classList.contains('show')&&typeof fullId!=='undefined'&&fullId,jb=document.getElementById('lnkJump');
 if(open&&peer({k:'n',id:fullId})){if(!jb){jb=document.createElement('button');jb.type='button';jb.id='lnkJump';jb.className='nlnk';jb.textContent='🔗';document.body.appendChild(jb)}jb.dataset.lk='n:'+fullId}else if(jb)jb.remove()}
function goTab(id){var t=findNT(id);if(!t||t.off){toast(TR('Tabul nu mai există'));return}try{if($('noteFull').classList.contains('show'))fullClose(false)}catch(_){}try{if(draftId)draftFinish()}catch(_){}noteTab=t.id;try{nFolder=''}catch(_){}saveNotes();renderNotes();try{ntChipShow()}catch(_){}}
function goNote(id){var n=findN(id);if(!n||n.del){toast(TR('Notița nu mai există'));return}try{if($('noteFull').classList.contains('show')&&fullId!==n.id)fullClose(false)}catch(_){}try{if(draftId)draftFinish()}catch(_){}noteTab=n.tab;try{nFolder=n.fd||''}catch(_){}saveNotes();renderNotes();setTimeout(function(){try{fullOpen(n.id)}catch(_){}},40)}
function jump(o){var p=peer(o);if(!p)return;window.__lnkFrom=null;if(p.k==='t')goTab(p.id);else goNote(p.id)}
function link(a,b){if(!a||!b||!kOf(a)||!kOf(b)){window.__lnkFrom=null;return}window.__lnkFrom=null;if(kOf(a)===kOf(b)){var had=!!peer(a);drop(a);toast(TR(had?'Legătura a fost scoasă':'Legarea a fost anulată'));try{renderNotes()}catch(_){}return}drop(a);drop(b);var L=load();L.push({a:{k:a.k,id:a.id},b:{k:b.k,id:b.id}});save(L);toast(TR('Legate. Apasă 🔗 ca să treci de la una la alta.'));try{renderNotes()}catch(_){}}
function arm(o){window.__lnkFrom={k:o.k,id:o.id};window.__lnkEat=1;armAt=Date.now();try{navigator.vibrate&&navigator.vibrate([12,30,18])}catch(_){}toast(TR('Alege tab-ul sau notița de legat'));clearTimeout(arm.t);arm.t=setTimeout(function(){if(window.__lnkFrom&&kOf(window.__lnkFrom)===kOf(o)){window.__lnkFrom=null;toast(TR('Legarea a fost anulată'));try{paint()}catch(_){}}},20000);try{paint()}catch(_){}}
function hit(t){if(!t||!t.closest)return null;if(t.closest('.nlnk'))return null;var tab=t.closest('#noteTabs .ntab[data-id]');if(tab){if(tab.id==='allTab'||tab.classList.contains('nadd1'))return null;return {k:'t',id:tab.dataset.id}}if(t.closest('button,a,input,textarea,select,.fdots,.edb'))return null;if($('noteFull')&&$('noteFull').classList.contains('show'))return null;var li=t.closest('#notesList .note[data-id]');if(li&&!li.classList.contains('nsep')&&!li.classList.contains('editing'))return {k:'n',id:li.dataset.id};return null}
var H=null;
function clr(){if(H){clearTimeout(H.t);H=null}}
document.addEventListener('touchstart',function(e){clr();if(e.touches.length!==1)return;var x=hit(e.target);if(!x)return;var p=e.touches[0];H={x:p.clientX,y:p.clientY,k:x.k,id:x.id,t:setTimeout(function(){var h=H;H=null;if(h)arm(h)},3000)}},{passive:true,capture:true});
document.addEventListener('touchmove',function(e){if(!H||!e.touches.length)return;var p=e.touches[0];if(Math.abs(p.clientX-H.x)>16||Math.abs(p.clientY-H.y)>16)clr()},{passive:true,capture:true});
document.addEventListener('touchend',function(){clr()},{capture:true,passive:true});
document.addEventListener('mousedown',function(e){if(e.button)return;clr();var x=hit(e.target);if(!x)return;H={x:e.clientX,y:e.clientY,k:x.k,id:x.id,t:setTimeout(function(){var h=H;H=null;if(h)arm(h)},3000)}});
document.addEventListener('mousemove',function(e){if(!H)return;if(Math.abs(e.clientX-H.x)>16||Math.abs(e.clientY-H.y)>16)clr()});
document.addEventListener('mouseup',function(){clr()});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.nlnk');if(b&&b.dataset.lk){e.preventDefault();e.stopPropagation();var p=b.dataset.lk.split(':');jump({k:p[0],id:p.slice(1).join(':')});return}if(!window.__lnkFrom)return;if(Date.now()-armAt<800){e.preventDefault();e.stopPropagation();return}var x=hit(e.target)||(function(){var tab=e.target.closest&&e.target.closest('#noteTabs .ntab[data-id]');if(tab&&tab.dataset.id)return {k:'t',id:tab.dataset.id};var li=e.target.closest&&e.target.closest('#notesList .note[data-id]');if(li)return {k:'n',id:li.dataset.id};return null})();if(!x)return;e.preventDefault();e.stopPropagation();link(window.__lnkFrom,x)},true);
var rn=window.renderNotes;if(typeof rn==='function')window.renderNotes=function(){var r=rn.apply(this,arguments);try{paint()}catch(_){}return r};
var fo=window.fullOpen;if(typeof fo==='function')window.fullOpen=function(){var r=fo.apply(this,arguments);setTimeout(paint,0);return r};
var fc=window.fullClose;if(typeof fc==='function')window.fullClose=function(){var r=fc.apply(this,arguments);setTimeout(paint,0);return r};
setTimeout(paint,500);
})();
