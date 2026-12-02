/* Notis module: tabs — Constante app + ordinea taburilor, urgențe. See MODULES.md */
'use strict';
var CREATOR_CONTACT='cluj1313@gmail.com';
var CREATOR_WA='';
window.notisWaNum=function(){var a='';try{a=localStorage.getItem('ns_crwa')||localStorage.getItem('ns_news_wa')||''}catch(_){}return String(a||CREATOR_WA||'').replace(/[^\d]/g,'')};
window.notisWaOpen=function(text,phone){var body=String(text||''),p=String(phone==null?notisWaNum():phone).replace(/[^\d]/g,''),app=p?('whatsapp://send?phone='+p+'&text='+encodeURIComponent(body)):('whatsapp://send?text='+encodeURIComponent(body)),web=p?('https://wa.me/'+p+'?text='+encodeURIComponent(body)):('https://wa.me/?text='+encodeURIComponent(body)),gone=false;
 function mark(){gone=true}document.addEventListener('visibilitychange',mark);window.addEventListener('pagehide',mark);
 try{location.href=app}catch(_){}
 setTimeout(function(){document.removeEventListener('visibilitychange',mark);window.removeEventListener('pagehide',mark);if(gone||document.hidden)return;try{location.href=web}catch(_){}},700)};
var NOTIS_TIER='Free',NOTIS_WEB_REL='v236';
var URG_ICONS=['⚡','⚠️','📯','❗','‼️','🚨','🚀','🧨','📢','📣','🪙','⏰','💣','🔴','⭕','❌','🚫','♨️','☣️','☢️'];
window.ntFixCur=function(){var t=findNT(noteTab);if(t&&!t.off)return;var v=noteTabs.filter(function(x){return !x.off})[0];if(v){noteTab=v.id;LS.set('ns_notetab',noteTab)}};
window.urgPre=function(n){if(!n||n.del)return '';var t=findNT(n.tab);if(!isUrgTab(t))return '';return '<span class="upre" aria-hidden="true">'+esc(LS.get('ns_urgico','🚨'))+'</span> '};

