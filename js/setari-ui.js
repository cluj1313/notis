/* Notis module: setari-ui — Setări: Iconiță + secțiuni pliabile. See MODULES.md */
'use strict';
(function(){var row=document.getElementById('icoRow'),hint=document.getElementById('icoHint');if(!row)return;var N=window.NotisNative,nat=!!(N&&N.iconSet&&N.iconGet);
 var css=document.createElement('style');css.textContent='#icoRow{display:flex;gap:14px}#icoRow .icc{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 6px;border-radius:14px;border:2px solid var(--line);background:rgba(var(--s1R),.35);color:var(--txt);font:inherit;font-size:13px;cursor:pointer}#icoRow .icc img{width:64px;height:64px;border-radius:16px}#icoRow .icc.cur{border-color:var(--cyan);box-shadow:0 0 0 1px var(--cyan)}#icoField .hint{font-size:12px;opacity:.75;margin-top:8px;line-height:1.35}#icoRow.off .icc{opacity:.55;cursor:default}';document.head.appendChild(css);
 function mark(k){row.querySelectorAll('.icc').forEach(function(b){b.classList.toggle('cur',b.dataset.ico===k)})}
 if(!nat){row.classList.add('off');mark('new');hint.textContent=TR('În browser, iconița aplicației instalate nu se poate schimba. O poți alege în aplicația Notis pentru Android.');return}
 var cur='new';try{cur=N.iconGet()||'new'}catch(e){}mark(cur);hint.textContent=TR('După schimbare, ecranul telefonului poate avea nevoie de câteva secunde ca să arate noua iconiță.');
 row.addEventListener('click',function(e){var b=e.target.closest('.icc');if(!b||b.dataset.ico===cur)return;var ok=false;try{ok=N.iconSet(b.dataset.ico)}catch(x){}
  var T=function(m){m=TR(m);if(typeof toast=='function')return toast(m);var t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(T._t);T._t=setTimeout(function(){t.classList.remove('show')},3000)};if(ok){cur=b.dataset.ico;mark(cur);T('Iconiță schimbată. Poate dura câteva secunde.')}else T('Nu s-a putut schimba iconița')})})();
/* v60: Setări — every section is a collapsible dropdown (default closed, state remembered in nt_secopen) */
(function(){var card=document.querySelector('#modal .card');if(!card)return;
 var st={};try{st=JSON.parse(localStorage.getItem('nt_secopen')||'{}')||{}}catch(e){st={}}
 var secs=[].slice.call(card.querySelectorAll('.sec:not(.secact)'));
 secs.forEach(function(h,i){var par=h.parentNode,box=document.createElement('div');box.className='secb';
  var n=h.nextSibling;while(n){var nx=n.nextSibling;if(n.nodeType===1&&(n.classList.contains('sec')||n.classList.contains('mrow')||n.querySelector('.sec')))break;box.appendChild(n);n=nx}
  par.insertBefore(box,h.nextSibling);h.classList.add('sect');h.setAttribute('role','button');h.setAttribute('tabindex','0');
  var set=function(o){h.classList.toggle('open',o);h.setAttribute('aria-expanded',o?'true':'false')};set(!!st[i]);
  var tg=function(){var o=!h.classList.contains('open');set(o);st[i]=o?1:0;try{localStorage.setItem('nt_secopen',JSON.stringify(st))}catch(e){}};
  h.addEventListener('click',tg);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})});
 var ab=document.getElementById('secDemo')||document.getElementById('secAbout');var abBody=ab&&ab.nextElementSibling;var abAnchor=(abBody&&abBody.classList.contains('secb'))?abBody:ab;
 if(ab&&!document.getElementById('abReset')){var hr=document.createElement('div');hr.className='sechr';hr.setAttribute('aria-hidden','true');var rb=document.createElement('button');rb.type='button';rb.id='abReset';rb.textContent='RESET';rb.style.cssText='display:inline-flex;align-self:flex-start;width:auto;margin:2px 0 8px;padding:1px 8px;border:0;border-radius:6px;background:#d32f2f;color:#fff;font-family:Roboto,system-ui,sans-serif;font-size:17px;font-weight:400;letter-spacing:0;line-height:1.35;text-transform:none';rb.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(window.notisResetAsk)notisResetAsk()});var sp=document.createElement('span');sp.textContent='cu backup automat';sp.style.cssText='margin-left:12px;font-weight:300';ab.parentNode.insertBefore(hr,abAnchor.nextSibling);ab.parentNode.insertBefore(rb,hr.nextSibling);ab.parentNode.insertBefore(sp,rb.nextSibling)}
 var sh=document.getElementById('secShare');if(sh){sh.classList.add('open');sh.setAttribute('aria-expanded','true')}
 var css=document.createElement('style');css.textContent='#modal .sect{cursor:pointer;display:flex;align-items:center;justify-content:space-between;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;padding-bottom:4px}'+
  '#modal .sect::after{content:none;display:none}'+
  '#modal .secact{cursor:pointer;display:flex;align-items:center;justify-content:space-between;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;padding-bottom:4px}#modal .secact::after{content:none;display:none}#modal .secact.shRow{justify-content:flex-start;gap:12px}#shareBox{display:flex;flex-direction:column;gap:8px;padding-top:6px}#shareBox .shRow{border:1px solid var(--line);border-radius:16px;background:rgba(var(--s1R),.4);padding:10px 12px}#modal .shRow .shApp{width:52px!important;height:52px!important;border-radius:14px!important;flex:none;object-fit:cover}#modal .shRow .shL{flex:1;min-width:0;font-size:18px!important;font-weight:650!important;letter-spacing:0!important;text-transform:none!important;color:inherit!important;opacity:1!important}#modal .shRow .shI{width:22px;height:22px;flex:none;color:var(--cyan)}'+'#modal .secb{display:none}#modal .sect.open+.secb,#modal .sect.open+#abReset+.secb,#modal .sect.open+.sechr+#abReset+.secb,#secShare.open+.secb{display:block}#modal .sechr{display:block;height:0;border:0;border-top:1px solid var(--line);margin:14px 0 10px;width:100%;flex:0 0 100%;clear:both}';document.head.appendChild(css)
;/* v183: Acasă / Firmă choice (Plăți + CRM), onboarding question, Plăți rename, quick settings per tab, Parole tap-to-unlock, Recordings defaults, backups */


})();
;/* v206: Backup = one section with two collapsible sub-sections (Backup manual / Backup automat), state in nt_bksub */
(function(){var g=document.getElementById('bkGrp');if(!g)return;var K='nt_bksub',st={};try{st=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){st={}}
 [].forEach.call(g.querySelectorAll('.ssec'),function(h){var k=h.id;var set=function(o){h.classList.toggle('open',o);h.setAttribute('aria-expanded',o?'true':'false')};set(!!st[k]);
  var tg=function(){var o=!h.classList.contains('open');set(o);st[k]=o?1:0;try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
  h.addEventListener('click',tg);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})});
 var c=document.createElement('style');c.textContent='#bkGrp .ssec{cursor:pointer;display:flex;align-items:center;justify-content:space-between;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;font-size:14px;font-weight:300;letter-spacing:.5px;color:var(--txt);padding:10px 2px 8px;margin:0 0 2px;border-bottom:1px solid rgba(127,127,127,.18)}#bkGrp .ssec .sparr::after{font-size:18px}#bkGrp .ssec.open .sparr::after{transform:none}#bkGrp .ssecb{display:none;padding-top:6px}#bkGrp .ssec.open+.ssecb{display:block}#bkSubR.off,#bkSubR.off+.ssecb{display:none!important}';document.head.appendChild(c);
 (function(){var row=document.getElementById('bkSubR');if(!row)return;var id='',offer='';try{id=localStorage.getItem('ns_reset_bk')||'';offer=localStorage.getItem('ns_reset_offer')||''}catch(e){}
  function hide(){row.classList.remove('open');row.classList.add('off')}
  if(!(offer==='1'&&id))hide();else row.classList.remove('off');
  var go=document.getElementById('bkResetGo');if(go)go.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();try{localStorage.removeItem('ns_reset_offer')}catch(_){}hide();if(typeof abRestore==='function')abRestore(id)});
  var head=document.getElementById('bkGrp')&&document.getElementById('bkGrp').previousElementSibling,modal=document.getElementById('modal'),seen=false;
  function drop(){try{if(localStorage.getItem('ns_reset_offer')!=='1')return;localStorage.removeItem('ns_reset_offer');hide()}catch(_){}}
  if(head){var was=head.classList.contains('open');new MutationObserver(function(){var on=head.classList.contains('open');if(on)seen=true;if(was&&!on)drop();was=on}).observe(head,{attributes:true,attributeFilter:['class']})}
  if(modal)new MutationObserver(function(){if(seen&&!modal.classList.contains('show'))drop()}).observe(modal,{attributes:true,attributeFilter:['class']})})()})();
