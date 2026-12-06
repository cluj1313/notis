/* KEEP — working Android Back handler, saved so later edits do not replace it.
   This file is NOT loaded by the app. The live copy is window.notisHandleBack in js/core.js.
   Behavior: close the top layer first; from a middle tab, one Back jumps to the first tab;
   on the first tab, Back leaves at once. If NotisNative.leave exists, Back asks first and Da calls leave(). */
window.notisHandleBack=function(){try{var S=function(id){var e=$(id);return !!(e&&e.classList.contains('show'))},C=function(id){var e=$(id);if(e)e.click()};
if(document.getElementById('allSheet')){document.getElementById('allSheet').remove();return true}
if(document.getElementById('ntExit')){document.getElementById('ntExit').remove();return true}
if(document.getElementById('pwBig')){try{if(window.xBigC)window.xBigC()}catch(_){}return true}
var _ps=document.getElementById('pwSheet');if(_ps&&_ps.classList.contains('show')){try{if(window.pwShClose)window.pwShClose()}catch(_){}return true}
if($('lpMenu')&&$('lpMenu').classList.contains('show')){lpClose();return true}
if(S('crop')){C('cropNo');return true}
var top=['cfModal','pinModal','alModal','alFire','prModal','voiceModal','recModal','tabModal','shModal','crmDlg','crmSheet'];
for(var ti=0;ti<top.length;ti++){if(S(top[ti])){var id=top[ti],btn={cfModal:'cfNo',pinModal:'pinCancel',alModal:'alCancel',alFire:'alOff',prModal:'prNo',voiceModal:'voiceClose',recModal:'recCancel',tabModal:'tmCancel'}[id];if(btn&&$(btn))C(btn);var m=$(id);if(m&&m.classList.contains('show')&&id!=='recModal')m.classList.remove('show');return true}}
if(S('phView')){phViewClose(false);if(history.state&&history.state.jvPh){nIgnorePop=true;try{history.back()}catch(_){nIgnorePop=false}}return true}
if(S('drPg')){drClose(false);return true}
if(S('noteFull')){try{var ae=document.activeElement;if(ae&&ae.blur)ae.blur()}catch(_){}fullClose(false);return true}
if(S('modal')){C('sX');if($('modal')&&$('modal').classList.contains('show'))$('modal').classList.remove('show');return true}
if(selOn()){selExit(false);return true}
var pg=$('notesPg');if(pg&&(pg.classList.contains('nsrch')||nQ)){nSearchClose();return true}
if(nTrash){nTrashOpen(false);return true}
if(nFolder){var fc=fdChain(nFolder);fdGo(fc.length>1?fc[fc.length-2].id:'');return true}
var VT=noteTabs.filter(function(t){return !t.off}),ix=VT.findIndex(function(t){return t.id===noteTab});
if(ix>0){if(draftId)draftFinish();noteTab=VT[0].id;saveNotes();renderNotes();ntChipShow();return true}
var canLeave=false;try{canLeave=!!(window.NotisNative&&NotisNative.leave)}catch(_){}
if(canLeave){ntExitAsk();return true}
return false;
}catch(e){console.warn(e);try{if($('noteFull')&&$('noteFull').classList.contains('show')){fullClose(false);return true}}catch(_){}}return false};