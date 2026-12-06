/* KEEP — TOATE / ALL as it works in v418.
   This file is NOT loaded. The live copy is allBoot and the noteTabs click in js/core.js.
   One tap opens the compact wrapped tabs. The next tap on a tab closes TOATE and opens that tab. */
/* click, after the + button and before the tab switch:
 if($('noteTabs').classList.contains('allopen')){$('noteTabs').classList.remove('allopen');try{LS.set('ns_allopen',0)}catch(_){}}
*/
function allBoot(){if(window.__allBoot)return;window.__allBoot=1;var st=document.createElement('style');st.id='allCss';st.textContent='#allTab{position:sticky;left:0;z-index:4;flex:none;font-weight:750;background:var(--bg,#12161c)}#allTab.allon{background:rgba(var(--acR),.16);color:var(--cyan);border-color:rgba(var(--acR),.75)}#noteTabs.allopen{flex-wrap:wrap;overflow-x:hidden;gap:4px;row-gap:4px;padding-bottom:6px}#noteTabs.allopen .ntab{padding:2px 8px;font-size:12px;line-height:1.2}#noteTabs.allopen #allTab{position:static}';document.head.appendChild(st);
 function pin(){var box=$('noteTabs');if(!box)return;var b=document.getElementById('allTab');if(!b){b=document.createElement('button');b.id='allTab';b.type='button';b.className='ntab nall'}b.textContent=NL==='ro'?'TOATE':'ALL';b.classList.toggle('allon',box.classList.contains('allopen'));if(box.firstChild!==b)box.insertBefore(b,box.firstChild)}
 window.allTap=function(){if(!ntPrem()){ntPremAsk();return}var box=$('noteTabs');if(!box)return;var on=!box.classList.contains('allopen');box.classList.toggle('allopen',on);try{LS.set('ns_allopen',on?1:0)}catch(_){}pin()};
 var prev=renderNoteTabs;renderNoteTabs=function(){prev();pin()};
 var box=$('noteTabs');if(box&&LS.get('ns_allopen',0)===1)box.classList.add('allopen');pin()}
