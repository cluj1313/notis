/* v278: long-press on the empty page picks the background colour again.
   The chosen colour paints the page (not a grey sheet). Light colours keep dark text.
   Share opens above Setări, with the free-period choices visible. */
(function(){'use strict';
function $(id){return document.getElementById(id)}
function T(s){try{return typeof TR==='function'?TR(s):s}catch(e){return s}}
function E(s){return typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&','<':'<','>':'>','"':'"',"'":'&#39;'}[c]})}
var PAL=['#06111f','#0e2438','#12352c','#1b3a28','#2a2418','#3a1d28','#1c1c1c','#0b0b0b','#163a5c','#0f4c3a','#1e4d40','#3d2a14','#4a1d2e','#243056','#1a3a4a','#2d3a22','#f7f3ea','#f3efe4','#e7eef5','#e5f0e8','#f8efe4','#f6e8ee','#eef2f4','#ffffff','#d9e4ef','#d5eadc','#f0e2c8','#e7d3c0','#c9d6e5','#b7d4c6','#efe6d6','#f4f1ea'];
function lum(c){var p=document.createElement('i');p.style.color=c;p.style.display='none';document.body.appendChild(p);var m=String(getComputedStyle(p).color).match(/[\d.]+/g);p.remove();if(!m||m.length<3)return .2;function L(v){v=v/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}return .2126*L(+m[0])+.7152*L(+m[1])+.0722*L(+m[2])}
function bgLumSync(){var R=document.documentElement;if(R.getAttribute('data-bg')!=='color'){R.removeAttribute('data-bglum');return}var c=getComputedStyle(R).getPropertyValue('--bgcol').trim()||'#1b3a5c';R.setAttribute('data-bglum',lum(c)>.55?'light':'dark')}
window.bgLumSync=bgLumSync;
if(window.bgColSet&&!window.bgColSet._v278){var _set=window.bgColSet;window.bgColSet=function(){var r=_set.apply(this,arguments);try{bgLumSync()}catch(e){}return r};window.bgColSet._v278=1}
try{new MutationObserver(function(){bgLumSync()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-bg','data-theme','style']})}catch(e){}
setTimeout(bgLumSync,0);
function curHex(){var c=getComputedStyle(document.documentElement).getPropertyValue('--bgcol').trim()||'#1b3a5c';return /^#[0-9a-f]{6}$/i.test(c)?c.toLowerCase():'#1b3a5c'}
function applyBg(hex){var now=(typeof LS!=='undefined')?LS.get('ns_bg','lup'):'lup';if(now&&now!=='color'&&typeof LS!=='undefined')LS.set('ns_bgprev',now);if(window.bgColSet)window.bgColSet(hex,1);else{document.documentElement.style.setProperty('--bgcol',hex);document.documentElement.setAttribute('data-bg','color');if(typeof LS!=='undefined'){LS.set('ns_bgcol',hex);LS.set('ns_bg','color')}}bgLumSync()}
function applyAuto(){var p=(typeof LS!=='undefined')?LS.get('ns_bgprev','none'):'none';if(!p||p==='color'||p==='photo')p='none';if(typeof LS!=='undefined')LS.set('ns_bg',p);if(typeof bgApply==='function')bgApply(p);bgLumSync()}
var fontHold=0,origTs=window.tsOpen;
if(typeof origTs==='function')window.tsOpen=function(){fontHold=1;return origTs.apply(this,arguments)};
function bgClose(){var m=$('bgMenu');if(m)m.remove();document.removeEventListener('pointerdown',bgOut,true)}
function bgOut(e){var m=$('bgMenu');if(m&&m.__hex&&Date.now()-m.__hex<1200)return;if(m&&!m.contains(e.target)){e.stopPropagation();e.preventDefault();bgClose()}}
function bgPaint(){var m=$('bgMenu');if(!m)return;var on=document.documentElement.getAttribute('data-bg')==='color',hex=curHex();m.querySelectorAll('.tsgrid button').forEach(function(b){b.classList.toggle('on',on&&(b.dataset.c||'')===hex)});var a=m.querySelector('.tsauto');if(a)a.classList.toggle('on',!on);var hx=m.querySelector('#bgHex');if(hx&&document.activeElement!==hx)hx.value=hex}
function bgQuickOpen(){if($('bgMenu'))return;bgClose();var m=document.createElement('div');m.id='bgMenu';m.setAttribute('role','dialog');
 m.innerHTML='<div class="tsh"><span>'+E(T('Culoare fundal'))+'</span><button type="button" class="tsx" data-bgx="x" aria-label="'+E(T('Închide'))+'">×</button></div>'+
  '<div class="tsgrid">'+PAL.map(function(c){return '<button type="button" data-bgx="c" data-c="'+c+'" style="background:'+c+'" aria-label="'+c+'"></button>'}).join('')+'</div>'+
  '<div class="tsprow"><button type="button" class="tsauto" data-bgx="auto" aria-label="'+E(T('Temă'))+'"></button><span class="tsal">'+E(T('Temă'))+'</span><button type="button" id="bgPlus" aria-label="'+E(T('Custom'))+'">+</button><span class="tsal">'+E(T('Custom'))+'</span><input type="color" id="bgHex" value="'+curHex()+'" aria-label="'+E(T('Custom'))+'"></div>'+
  '<p class="bghint">'+E(T('Culoarea acoperă ecranul. Textul rămâne lizibil.'))+'</p>'+
  '<button type="button" class="tsrs" data-bgx="font">'+E(T('Aspect text'))+'</button>';
 document.body.appendChild(m);bgPaint();
 m.addEventListener('click',function(e){var b=e.target.closest('[data-bgx]');if(!b&&e.target.id!=='bgPlus')return;var a=b?b.dataset.bgx:'';
  if(e.target.id==='bgPlus'){m.__hex=Date.now();var hx=m.querySelector('#bgHex');if(hx)hx.click();return}
  if(a==='x'){bgClose();return}
  if(a==='auto'){applyAuto();bgPaint();return}
  if(a==='c'){applyBg(b.dataset.c);bgPaint();return}
  if(a==='font'){bgClose();fontHold=1;if(typeof origTs==='function')origTs()}});
 m.addEventListener('input',function(e){if(e.target.id!=='bgHex')return;applyBg(e.target.value);bgPaint()});
 var hxEl=m.querySelector('#bgHex');if(hxEl)hxEl.addEventListener('pointerdown',function(){m.__hex=Date.now()});
 setTimeout(function(){document.addEventListener('pointerdown',bgOut,true)},0)}
window.bgQuickOpen=bgQuickOpen;
try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var ns=ms[i].addedNodes;for(var j=0;j<ns.length;j++){var n=ns[j];if(!n||n.id!=='tsMenu')continue;if(fontHold){fontHold=0;n.setAttribute('data-keep','1');return}n.remove();bgQuickOpen();return}}}).observe(document.body,{childList:true})}catch(e){}
var sh=$('sShareApp');
if(sh&&!sh._v278){sh._v278=1;sh.addEventListener('click',function(){setTimeout(function(){var m=$('spModal');if(m&&m.classList.contains('show'))m.style.zIndex='80'},30)})}
})();
