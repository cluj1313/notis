/* Notis v224: text Separator in note lists (tabs / folders): + → Separator; long-press → Redenumește / Schimbă fundal / Mută / Șterge (Da/Nu → coș, recuperabil). See MODULES.md */
'use strict';
(function(){
function q(s){return document.querySelector(s)}
function plainTab(){try{return !(typeof kindOf==='function'&&kindOf())&&!nTrash&&!tbHidden(noteTab)}catch(_){return false}}
function ask(txt,yes){var m=$('cfModal'),cf=m.querySelector('.cftxt'),t0=cf.textContent,ok=$('cfOk'),no=$('cfNo'),o0=ok.textContent,n0=no.textContent;cf.textContent=txt;ok.textContent=TR('Da');no.textContent=TR('Nu');var back=function(){cf.textContent=t0;ok.textContent=o0;no.textContent=n0};ok.onclick=function(){jvClose('cfModal');back();yes()};no.onclick=function(){jvClose('cfModal');back()};m.classList.add('show')}
function menu(li,html,kind){lpCur={li:li,spx:kind};li.classList.add('jv-lpon');$('lpBox').innerHTML=html;$('lpMenu').classList.add('show');lpPos()}
function B(a,t){return '<button data-spx="'+a+'">'+esc(t)+'</button>'}
/* + → Notiță / Separator (only on plain note tabs; other tab kinds keep their own +) */
$('noteFab').addEventListener('click',function(e){if(!plainTab()||(typeof selOn==='function'&&selOn()))return;e.stopImmediatePropagation();e.preventDefault();
 menu(this,'<div class="lph">'+esc(TR('Adaugă'))+'</div>'+B('newn','📝 '+TR('Notiță'))+B('news','➖ '+TR('Separator'))+B('newl','— '+TR('Linie')),'fab')},true);
function sepMake(v){var tM=findNT(noteTab);if(tM&&tM.sort)delete tM.sort;var now=new Date().toISOString(),n={id:ntUid(),text:v,sep:1,ts:now,createdAt:now,updatedAt:now,tab:noteTab};var _fc=typeof fdCur==='function'?fdCur():nFolder;if(_fc)n.fd=_fc;notes.push(n);nPlaceNew(n);saveNotes();renderNotes();
 setTimeout(function(){var li=q('#notesList .nsep[data-id="'+n.id+'"]');if(li)try{li.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}},60)}
function sepNew(){jvPrompt(TR('Separator'),'',function(v){sepMake(String(v||'').trim().slice(0,80))})}
window.sepMenu=sepMenu;function sepMenu(li){var n=findN(li.dataset.id);if(!n)return;menu(li,'<div class="lph">'+esc(String(n.text||'').trim())+'</div>'+B('ren',TR('📛 Redenumește'))+B('col',TR('🎨 Culoare'))+B('top','⏫ '+TR('Mută la început'))+B('up','⬆ '+TR('Mută sus'))+B('down','⬇ '+TR('Mută jos'))+B('bottom','⏬ '+TR('Mută la sfârșit'))+'<button data-spx="del" class="dng">🗑 '+esc(TR('Șterge'))+'</button>','sep')}
/* v279: move a separator from its menu (top / up / down) — drag alone could not cross pinned rows or reach the top reliably.
   Reorders the visible siblings (same tab + folder) in the notes array; manual sort is forced, like sepMake. Backups untouched. */
function sepMove(n,mode){var sib=notes.filter(function(x){return !x.del&&x.tab===n.tab&&(x.fd||'')===(n.fd||'')&&(x.lock||String(x.text||'').trim()||x.sep)});var i=sib.indexOf(n);if(i<0)return;
 if(mode==='top'){if(i===0){toast(TR('E deja la început'));return}sib.splice(i,1);sib.unshift(n);if(sib.some(function(x){return x!==n&&x.pin}))n.pin=1;else delete n.pin}
 else if(mode==='up'){if(i===0){toast(TR('E deja sus'));return}var u=sib[i-1];sib[i-1]=n;sib[i]=u;if(u.pin)n.pin=1;else delete n.pin}
 else if(mode==='down'){if(i>=sib.length-1){toast(TR('E deja jos'));return}var d=sib[i+1];sib[i+1]=n;sib[i]=d;if(d.pin)n.pin=1;else delete n.pin}
 else if(mode==='bottom'){if(i>=sib.length-1){toast(TR('E deja la sfârșit'));return}sib.splice(i,1);sib.push(n);delete n.pin}
 else return;
 var slots=[];notes.forEach(function(x,k){if(sib.indexOf(x)>=0)slots.push(k)});slots.forEach(function(k,j){notes[k]=sib[j]});
 var tM=findNT(noteTab);if(tM&&tM.sort)delete tM.sort;n.updatedAt=new Date().toISOString();saveNotes();renderNotes();
 setTimeout(function(){var li=q('#notesList .nsep[data-id="'+n.id+'"]');if(li)try{li.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}},60)}
/* v231: separator pill colours — 12 vivid + 12 pale shades, plus "Implicit" (theme colour). Text colour is chosen automatically (sepInk). */
var SP_V=['#ef4444','#f97316','#f59e0b','#eab308','#84cc16','#22c55e','#14b8a6','#06b6d4','#3b82f6','#6366f1','#a855f7','#ec4899'],SP_P=['#fecaca','#fed7aa','#fde68a','#fef08a','#d9f99d','#bbf7d0','#99f6e4','#a5f3fc','#bfdbfe','#c7d2fe','#e9d5ff','#fbcfe8'];
window.sepPalHtml=function(cur,attr){var name=String(attr||'data-spc').replace(/^data-/,'');if(window.nsPickHtml)return '<div class="lph">'+esc(TR('Culoare'))+'</div>'+window.nsPickHtml(name,cur||'');return ''};
function sepPal(li){var n=findN(li.dataset.id);if(!n)return;menu(li,sepPalHtml(n.color||'','data-spc'),'sepc')}
$('lpMenu').addEventListener('click',function(e){var c=lpCur;if(!c||!c.spx||lpJust)return;var b=e.target.closest('button');if(!b)return;e.stopPropagation();e.preventDefault();
 var li=c.li,id=li&&li.dataset&&li.dataset.id,n=id&&findN(id),a=b.dataset.spx;
 if(c.spx==='sepc'){if(!n){lpClose();return}if(b.classList.contains('nsplus')){var ix=b.parentNode.querySelector('.nshex');if(ix)ix.click();return}var col=b.dataset.spc;if(col==null)return;if(col)n.color=col;else delete n.color;n.updatedAt=new Date().toISOString();saveNotes();renderNotes();return}
 lpClose();
 if(a==='newn'){fullNew();return}if(a==='news'){sepNew();return}if(a==='newl'){sepMake('');return}if(!n)return;
 if(a==='ren'){jvPrompt(TR('Redenumește'),String(n.text||'').trim(),function(v){v=String(v||'').trim();if(!v)return;n.text=v;n.updatedAt=new Date().toISOString();saveNotes();renderNotes()});return}
 if(a==='col'){var l2=q('#notesList .nsep[data-id="'+id+'"]');if(l2)sepPal(l2);return}
 if(a==='top'||a==='up'||a==='down'||a==='bottom'){sepMove(n,a);if(a==='up'||a==='down')setTimeout(function(){var li=q('#notesList .nsep[data-id="'+n.id+'"]');if(li)sepMenu(li)},90);return}
 if(a==='del'){ask(TR('Ștergi separatorul?'),function(){n.del=new Date().toISOString();saveNotes();renderNotes();toast(TR('Mutată în coș'))})}},true);
/* v262: a separator moves like a Parole row (hold, then drag — core.js). Tap still does not open an editor. */
document.addEventListener('click',function(e){var li=e.target.closest&&e.target.closest('#notesList .nsep');if(!li||e.target.closest('.fdots')||nTrash)return;if(typeof selOn==='function'&&selOn())return;e.stopPropagation();e.preventDefault()},true);
document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('#notesList .nsep'))e.preventDefault()},true);

/* v224: on a FRESH install only Taskuri, Cumpărături, Medicamente and Înregistrări start visible; the other tabs start off (Setări → Taburi turns them on).
   Runs once (ns_fresh224); existing installs are never touched (NS_FRESH is false as soon as any data exists). */
(function(){if(typeof NS_FRESH==='undefined'||!NS_FRESH||LS.get('ns_fresh224',null))return;var seen={};
 function keep(t){return t.kind==='task'||t.kind==='med'||t.kind==='rec'||(t.id==='c'&&!t.kind)}
 function pass(first){try{if(first){var r=qrTab(true);if(r)delete r.off;try{if(typeof RECS!=='undefined'&&RECS.vis!==1){RECS.vis=1;qrSave()}}catch(_){}}
  var ch=false;noteTabs.forEach(function(t){if(seen[t.id])return;seen[t.id]=1;if(keep(t)){if(t.off){delete t.off;ch=true}}else if(!t.off){t.off=1;ch=true}});
  if(ch||first){if(window.ntFixCur)ntFixCur();saveNotes();renderNotes()}}catch(e){console.warn(e)}}
 pass(true);setTimeout(function(){pass(false);LS.set('ns_fresh224',1)},2500)})();
})();
