/* v231: ⋮ on every folder and note row — Redenumește, Mută, Culoare, (Share), Blochează, Șterge. Same compact menu as the tab long-press menu. Reuses the existing actions (fdRename/fdMove/fdLock/fdDel, nShare/lkLock/noteDel); long-press is unchanged. */
(function(){
 function pal(list,attr,cur,def){var h='<div class="lph">'+esc(TR('Culoare'))+'</div><div class="npal">';list.forEach(function(k){h+='<button '+attr+'="'+esc(k[0])+'" class="'+(cur===k[0]?'cur':'')+'" style="--nc:'+esc(def?(ncT(k[0])||'#0a1d30'):k[0])+'" aria-label="'+esc(k[1])+'"><i'+(def&&!k[0]?' class="ncdef"':'')+'></i></button>'});return h+'</div>'}
 function show(li,btn,c){lpCur=c;c.li=li;c.anc=btn;li.classList.add('jv-lpon');$('lpMenu').classList.add('show');try{lpJust=false}catch(_){}lpPos()}
 window.rwOpen=function(li,btn){
  if(li.classList.contains('nsep')){if(window.sepMenu){try{lpJust=false}catch(_){}sepMenu(li);if(lpCur){lpCur.anc=btn;lpPos()}}return}
  if(li.classList.contains('nfo')){var f=findF(li.dataset.fid);if(!f||f.del)return;
   $('lpBox').innerHTML='<button data-a="fsub">'+esc(TR('📁 Subfolder'))+'</button><button data-a="fren">'+esc(TR('📛 Redenumește'))+'</button><button data-a="fmv">'+esc(TR('📦 Mută'))+'</button><button data-a="fcol">'+esc(TR('🎨 Culoare'))+'</button>'+(f.lk?'<button data-a="funl">'+esc(TR('🔓 Deblochează'))+'</button>':'<button data-a="flock">'+esc(TR('🔒 Blochează'))+'</button>')+'<button data-a="fdel" class="dng">'+esc(TR('🗑 Șterge'))+'</button>';
   show(li,btn,{fd:f.id});return}
  var n=findN(li.dataset.id);if(!n||n.del)return;
  try{nShP=!(n.lock&&!n._key)?nSharePrep(n):null}catch(_){nShP=null}
  $('lpBox').innerHTML=(n.lock?'':'<button data-a="nren">'+esc(TR('📛 Redenumește'))+'</button>')+'<button data-a="nmv">'+esc(TR('📦 Mută'))+'</button><button data-a="rcol">'+esc(TR('🎨 Culoare'))+'</button>'+(n.lock?'':'<button data-a="nlbl">'+esc(TR('🏷 Etichete'))+'</button>')+'<button data-a="nshr">'+SH_SVG+' Share</button>'+(n.lock?'<button data-a="nunl">'+esc(TR('🔓 Deblochează'))+'</button>':'<button data-a="nlock">'+esc(TR('🔒 Blochează'))+'</button>')+'<button data-a="ndel" class="dng">'+esc(TR('🗑 Șterge'))+'</button>';
  show(li,btn,{note:true})};
 function renameNote(n){var it=null,t=String(n.text||'').split('\n'),i=0;while(i<t.length&&!t[i].trim())i++;var cur=(t[i]||'').trim();
  jvPrompt(TR('Redenumește'),cur,function(nm){nm=String(nm||'').trim().replace(/\s*\n\s*/g,' ');if(!nm||nm===cur)return;var m=findN(n.id);if(!m)return;saveNotes();
   if(m.type==='check'){m.title=nm;chkSync(m)}
   else if(m.type==='mix'){var b0=(m.blocks||[])[0];if(b0&&b0.t==='text'){var L=String(b0.v||'').split('\n'),j=0;while(j<L.length&&!L[j].trim())j++;if(j<L.length)L[j]=nm;else L=[nm];b0.v=L.join('\n')}else{m.blocks=m.blocks||[];m.blocks.unshift({id:bUid(),t:'text',v:nm})}mSync(m)}
   else{var L2=String(m.text||'').split('\n'),k=0;while(k<L2.length&&!L2[k].trim())k++;if(k<L2.length)L2[k]=nm;else L2=[nm];m.text=L2.join('\n')}
   m.updatedAt=new Date().toISOString();nFlush();renderNotes()})}
 window.rwAct=function(b,c){var a=b.dataset.a,id;
  if(c.fd){var f=findF(c.fd);if(!f){lpClose();return true}
   if(a==='fcol'){$('lpBox').innerHTML=pal(NT_COLORS,'data-fcc',f.color||'#3fd8ff',0);lpPos();return true}
   if(b.dataset.fcc!=null){var v=b.dataset.fcc;lpClose();if(v==='#3fd8ff')delete f.color;else f.color=v;saveNotes();renderNotes();return true}
   return false}
  if(!c.note)return false;var li=c.li;id=li&&li.dataset.id;
  if(a==='nren'){lpClose();var n=findN(id);if(n&&!n.lock)renameNote(n);return true}
  if(a==='rcol'){var n2=findN(id)||{};$('lpBox').innerHTML=pal(NC,'data-rcl',n2.color||'',1);lpPos();return true}
  if(b.dataset.rcl!=null){var n3=findN(id);lpClose();if(n3){saveNotes();if(b.dataset.rcl)n3.color=b.dataset.rcl;else delete n3.color;n3.updatedAt=new Date().toISOString();nFlush();renderNotes()}return true}
  return false};
})();

/* ---------- v231: separators in Taskuri and Înregistrări (flat row lists that sort themselves by date/time). A separator is stored apart from the rows
   (ns_seps = {tabId:[{id,t,c,a,n}]}: a = row it sits after, n = row it sits before, used when a is gone) so no task / recording is ever touched. ---------- */
(function(){
 var KEY='ns_seps',D=null,LT=null,ARM=null;
 function all(){var o=LS.get(KEY,null);return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}
 function lst(tab){var a=all()[tab];return Array.isArray(a)?a:[]}
 function save(tab,L){var o=all();if(L.length)o[tab]=L;else delete o[tab];LS.set(KEY,o)}
 function cfg(){var t=findNT(noteTab);if(!t||nTrash||nFolder||(typeof tbHidden==='function'&&tbHidden(noteTab)))return null;if(t.kind==='task')return{c:'.tkv',r:'.tki[data-id]'};if(t.kind==='rec')return{c:'.qrv',r:'.qri[data-id]'};return null}
 function box(){var g=cfg();return g?document.querySelector('#spView '+g.c):null}
 function rows(){var g=cfg(),b=box();return g&&b?[].slice.call(b.querySelectorAll(g.r)):[]}
 function pill(x){var c=x.c?ncT(x.c):'';return '<span class="sepp"'+(c?' style="'+esc(sepStyle(c))+'"':'')+'>'+esc(x.t)+'</span>'}
 function el(x){var d=document.createElement('div');d.className='spsep'+(String(x.t||'').trim()?'':' nline');d.dataset.sid=x.id;var c=x.c?ncT(x.c):'',ink=c?(String(sepStyle(c)).match(/color:([^;]+)/)||[])[1]:'';d.innerHTML='<span class="sept"'+(ink?' style="color:'+esc(ink)+'"':'')+'>'+(String(x.t||'').trim()?pill(x):'')+'</span>'+DOTS_BTN;return d}
 function deco(){if(window.__tkD)return;var b=box(),g=cfg();if(!b||!g)return;[].forEach.call(b.querySelectorAll('.spsep'),function(e){e.remove()});var R=rows(),L=lst(noteTab);if(!L.length)return;
  function byId(id){for(var i=0;i<R.length;i++)if(R[i].dataset.id===id)return R[i];return null}
  var top=R.length?R[0]:null;
  L.forEach(function(x){var e=el(x),A=x.a&&byId(x.a),N=x.n&&byId(x.n),ref;
   if(A){var at=A;while(at.nextElementSibling&&at.nextElementSibling.classList.contains('spsep')&&at.nextElementSibling.dataset.sid!==x.id)at=at.nextElementSibling;at.parentNode.insertBefore(e,at.nextSibling)}
   else if(N)N.parentNode.insertBefore(e,N);
   else if(top)top.parentNode.insertBefore(e,top);else b.appendChild(e)})}
 new MutationObserver(function(){deco()}).observe($('spView'),{childList:true});
 /* + → Sarcină / Separator (Taskuri) · Separator (Înregistrări) */
 window.sxFab=function(f){var g=cfg();if(!g)return false;var t=findNT(noteTab);
  var task=t&&t.kind==='task'?'<button data-xs="task">'+esc('📝 '+TR('Sarcină'))+'</button>':'';
  lpCur={li:f,xs:'fab',anc:f};$('lpBox').innerHTML='<div class="lph">'+esc(TR('Adaugă'))+'</div>'+task+'<button data-xs="new">'+esc('➖ '+TR('Separator'))+'</button><button data-xs="line">'+esc('— '+TR('Linie'))+'</button>';$('lpMenu').classList.add('show');try{lpJust=false}catch(_){}lpPos();return true};
 function addSep(v){var L=lst(noteTab),R=rows(),last=R.length?R[R.length-1].dataset.id:'';L.push({id:'sx'+ntUid(),t:String(v||'').slice(0,80),a:last,n:''});save(noteTab,L);deco();setTimeout(function(){var e=document.querySelector('#spView .spsep[data-sid="'+L[L.length-1].id+'"]');if(e)try{e.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}},50)}
 function neu(){jvPrompt(TR('Separator'),'',function(v){addSep(String(v||'').trim())})}
 function ask(txt,yes){var m=$('cfModal'),cf=m.querySelector('.cftxt'),t0=cf.textContent,ok=$('cfOk'),no=$('cfNo'),o0=ok.textContent,n0=no.textContent,k0=ok.onclick,j0=no.onclick;cf.textContent=txt;ok.textContent=TR('Da');no.textContent=TR('Nu');var back=function(){cf.textContent=t0;ok.textContent=o0;no.textContent=n0};ok.onclick=function(){jvClose('cfModal');back();yes()};no.onclick=function(){jvClose('cfModal');back()};m.classList.add('show')}
 function find(id){var L=lst(noteTab);for(var i=0;i<L.length;i++)if(L[i].id===id)return{L:L,i:i,x:L[i]};return null}
 function openMenu(e0,btn){var f=find(e0.dataset.sid);if(!f)return;lpCur={li:e0,xs:'sep',anc:btn,sid:f.x.id};e0.classList.add('jv-lpon');
  $('lpBox').innerHTML='<button data-xs="ren">'+esc(TR('📛 Redenumește'))+'</button><button data-xs="col">'+esc(TR('🎨 Culoare'))+'</button><button data-xs="mv">'+esc('✥ '+TR('Mută (drag & drop)'))+'</button><button data-xs="del" class="dng">'+esc(TR('🗑 Șterge'))+'</button>';
  $('lpMenu').classList.add('show');try{lpJust=false}catch(_){}lpPos()}
 $('lpMenu').addEventListener('click',function(e){var c=lpCur;if(!c||!c.xs||c.xs==='shr'||lpJust)return;var b=e.target.closest('button');if(!b)return;e.stopPropagation();e.preventDefault();
  if(c.xs==='fab'){lpClose();if(b.dataset.xs==='new')neu();else if(b.dataset.xs==='line')addSep('');else if(b.dataset.xs==='task'&&window.tkNew)tkNew();else if(b.dataset.xs==='task'){var nb=document.querySelector('#spView [data-ta=new]');if(nb)nb.click()}return}
  var f=find(c.sid),a=b.dataset.xs;
  if(c.xs==='pal'){if(b.dataset.spc==null||!f){return}var v=b.dataset.spc;lpClose();if(v)f.x.c=v;else delete f.x.c;save(noteTab,f.L);deco();return}
  lpClose();if(!f)return;var e0=document.querySelector('#spView .spsep[data-sid="'+f.x.id+'"]');
  if(a==='ren')jvPrompt(TR('Redenumește'),f.x.t,function(v){v=String(v||'').trim();if(!v)return;f.x.t=v.slice(0,80);save(noteTab,f.L);deco()});
  else if(a==='col'&&e0){lpCur={li:e0,xs:'pal',anc:e0.querySelector('.fdots'),sid:f.x.id};$('lpBox').innerHTML=sepPalHtml(f.x.c||'','data-spc');$('lpMenu').classList.add('show');try{lpJust=false}catch(_){}lpPos()}
  else if(a==='mv'&&e0){ARM=e0;toast(TR('Trage separatorul sus sau jos'));e0.classList.add('drag')}
  else if(a==='del')ask(TR('Ștergi separatorul?'),function(){var g=find(f.x.id);if(!g)return;g.L.splice(g.i,1);save(noteTab,g.L);deco();toast(TR('Șters'))})},true);
 /* v262: hold ~0.45s (or Mută, which arms the row), then drag in the same gesture. Touch, not pointer — pointercancel was ending the drag on the phone. */
 var Sdr=null,Slt=null,Sraf=0,Sy=0;
 function sY(){return Sdr&&Sdr.sc?Sdr.sc.scrollTop:(window.pageYOffset||0)}
 function sBegin(el){var pg=$('notesPg');window.__tkD=1;Sdr={el:el,sc:pg,y0:Sy,s0:pg?pg.scrollTop:0,moved:0};el.classList.add('drag');try{navigator.vibrate&&navigator.vibrate(20)}catch(_){}ARM=null}
 function sTr(){var d=Sy-Sdr.y0+(sY()-Sdr.s0);Sdr.el.style.transform='translateY('+d+'px)';return d}
 function sKids(){var g=cfg();if(!g||!Sdr)return [];return [].filter.call(Sdr.el.parentNode.children,function(x){return x.classList&&(x.classList.contains('spsep')||x.matches(g.r))})}
 function sPlace(){if(!Sdr)return;var d=sTr(),L=sKids(),i=L.indexOf(Sdr.el),nx=L[i+1],pv=L[i-1];
  if(d>0&&nx&&d>nx.offsetHeight/2){var o=Sdr.el.offsetTop;Sdr.el.parentNode.insertBefore(Sdr.el,nx.nextSibling);Sdr.y0+=Sdr.el.offsetTop-o;sTr();Sdr.moved=1}
  else if(d<0&&pv&&-d>pv.offsetHeight/2){var o2=Sdr.el.offsetTop;Sdr.el.parentNode.insertBefore(Sdr.el,pv);Sdr.y0+=Sdr.el.offsetTop-o2;sTr();Sdr.moved=1}}
 function sAuto(){Sraf=0;if(!Sdr)return;var sc=Sdr.sc,top=sc?sc.getBoundingClientRect().top:0,bot=sc?sc.getBoundingClientRect().bottom:innerHeight,z=70,v=0;
  if(Sy<top+z)v=-Math.ceil((top+z-Sy)/4);else if(Sy>bot-z)v=Math.ceil((Sy-(bot-z))/4);
  if(v){v=Math.max(-16,Math.min(16,v));var o=sY();if(sc)sc.scrollTop=o+v;else window.scrollBy(0,v);if(sY()!==o)sPlace();Sraf=requestAnimationFrame(sAuto)}}
 function sSt(e,y){if(Sdr)return;var t=e.target;if(!t.closest||t.closest('button,.fdots,input,textarea,a'))return;var s=t.closest('#spView .spsep');if(!s)return;Sy=y;
  if(ARM===s){if(e.cancelable)e.preventDefault();sBegin(s);return}
  Slt={x:e.touches?e.touches[0].clientX:e.clientX,y:y,el:s,t:setTimeout(function(){var q=Slt;Slt=null;if(q&&q.el.isConnected)sBegin(q.el)},450)}}
 function sMv(e,x,y){if(Slt){if(Math.abs(x-Slt.x)>8||Math.abs(y-Slt.y)>8){clearTimeout(Slt.t);Slt=null}return}if(!Sdr)return;if(e.cancelable)e.preventDefault();Sy=y;sPlace();if(!Sraf)Sraf=requestAnimationFrame(sAuto)}
 function sEn(){if(Slt){clearTimeout(Slt.t);Slt=null}if(!Sdr)return;var d=Sdr;Sdr=null;window.__tkD=0;if(Sraf)cancelAnimationFrame(Sraf);d.el.classList.remove('drag');d.el.style.transform='';lpJust=true;setTimeout(function(){lpJust=false},500);if(!d.moved)return;
  var g=cfg(),f=find(d.el.dataset.sid);
  if(f&&g){var a='',n='',p=d.el.previousElementSibling,q=d.el.nextElementSibling;while(p&&!p.matches(g.r))p=p.previousElementSibling;while(q&&!q.matches(g.r))q=q.nextElementSibling;if(p)a=p.dataset.id;if(q)n=q.dataset.id;f.x.a=a;f.x.n=n;f.L.splice(f.i,1);f.L.push(f.x);save(noteTab,f.L)}
  deco()}
 document.addEventListener('touchstart',function(e){if(e.touches.length===1)sSt(e,e.touches[0].clientY)},{passive:false});
 document.addEventListener('touchmove',function(e){if(e.touches.length)sMv(e,e.touches[0].clientX,e.touches[0].clientY)},{passive:false});
 document.addEventListener('touchend',sEn);document.addEventListener('touchcancel',sEn);
 document.addEventListener('mousedown',function(e){if(e.button===0)sSt(e,e.clientY)});
 document.addEventListener('mousemove',function(e){sMv(e,e.clientX,e.clientY)});
 document.addEventListener('mouseup',sEn);
 document.addEventListener('contextmenu',function(e){if((Sdr||Slt||ARM)&&e.target.closest&&e.target.closest('#spView .spsep'))e.preventDefault()},true);
 /* the ⋮ on a separator row */
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#spView .spsep .fdots');if(!b)return;e.stopPropagation();e.preventDefault();var s=b.closest('.spsep');if(lpJust)return;openMenu(s,b)},true);
 /* backups carry the separators; restoring a backup that has none leaves the current ones alone */
 function wrap(){var c=window.spCollect,a=window.spApply;if(!c||c._v231)return;window.spCollect=function(){var o=c.apply(this,arguments)||{};var s=all();if(Object.keys(s).length)o[KEY]=s;return o};window.spCollect._v231=1;
  window.spApply=function(d){var r=a&&a.apply(this,arguments);try{if(d&&d[KEY]&&typeof d[KEY]==='object'){LS.set(KEY,d[KEY]);deco()}}catch(_){}return r}}
 wrap();if(!window.spCollect||!window.spCollect._v231)addEventListener('load',wrap);
 document.addEventListener('click',function(e){var f=e.target.closest&&e.target.closest('#noteFab');if(!f)return;var t=findNT(noteTab);if(t&&t.kind==='rec'&&cfg()&&!(typeof selOn==='function'&&selOn())){e.preventDefault();e.stopImmediatePropagation();sxFab(f)}},true);
 window.sxDeco=deco;
 /* v232: per-row ⋮ with Share (Înregistrări, Plăți). Generic: rowShMenu(btn, row, fn) -> menu with the Share glyph; fn() runs the existing share action. */
 window.rowShMenu=function(btn,row,fn){lpCur={li:row,xs:'shr',anc:btn,fn:fn};row.classList.add('jv-lpon');$('lpBox').innerHTML='<button data-xs="shr">'+SH_SVG+' Share</button>';$('lpMenu').classList.add('show');try{lpJust=false}catch(_){}lpPos()};
 $('lpMenu').addEventListener('click',function(e){var c=lpCur;if(!c||c.xs!=='shr'||lpJust)return;var b=e.target.closest('button');if(!b)return;e.stopPropagation();e.preventDefault();var f=c.fn;lpClose();if(f)f()},true);
})();
