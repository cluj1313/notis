/* Modern colour sheet. Replaces the system colour dialog for every input[type=color]. */
(function(){
var tgt=null,orig='',H=0,S=1,V=1,box,pad,knob,hue,prev,hex,sw;
function hex2(n){return ('0'+Math.max(0,Math.min(255,Math.round(n))).toString(16)).slice(-2)}
function hsvRgb(h,s,v){h=((h%360)+360)%360;s=Math.max(0,Math.min(1,s));v=Math.max(0,Math.min(1,v));var c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c,r=0,g=0,b=0;
 if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}
 return [Math.round((r+m)*255),Math.round((g+m)*255),Math.round((b+m)*255)]}
function rgbHsv(r,g,b){r/=255;g/=255;b/=255;var M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,h=0;if(d){if(M===r)h=((g-b)/d)%6;else if(M===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return [h,M?d/M:0,M]}
function cur(){var p=hsvRgb(H,S,V);return '#'+hex2(p[0])+hex2(p[1])+hex2(p[2])}
function fromHex(v){var m=/^#?([0-9a-f]{6})$/i.exec(String(v||''));if(!m)return;var n=parseInt(m[1],16),o=rgbHsv(n>>16&255,n>>8&255,n&255);H=o[0];S=o[1];V=o[2]}
function paint(){var c=cur();pad.style.background='linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl('+Math.round(H)+',100%,50%))';knob.style.left=(S*100)+'%';knob.style.top=((1-V)*100)+'%';knob.style.background=c;prev.style.background=c;hex.textContent=c.toUpperCase();hue.value=String(Math.round(H))}
function push(){if(!tgt)return;var c=cur();if(tgt.value.toLowerCase()===c)return;tgt.value=c;try{tgt.dispatchEvent(new Event('input',{bubbles:true}))}catch(_){}}
function place(e){var r=pad.getBoundingClientRect();if(!r.width)return;S=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));V=1-Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));paint();push()}
function close(){box.hidden=true;tgt=null}
function done(keep){if(!keep&&tgt){tgt.value=/^#[0-9a-f]{6}$/i.test(orig)?orig:'#808080';try{tgt.dispatchEvent(new Event('input',{bubbles:true}))}catch(_){}}close()}
function open(el){if(box.hidden===false&&tgt===el)return;if(box.hidden===false)close();tgt=el;orig=/^#[0-9a-f]{6}$/i.test(el.value)?el.value:'#cc0000';fromHex(orig);paint();box.hidden=false}
function arm(el){if(!el||el.dataset.mxarm)return;el.dataset.mxarm='1';
 el.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();open(el)},true);
 el.addEventListener('mousedown',function(e){e.preventDefault()},true);
 el.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open(el)},true)}
function boot(){
 box=document.createElement('div');box.id='mxPick';box.hidden=true;
 box.innerHTML='<div class="mxcard" role="dialog" aria-label="'+ (window.TR?TR('Alege culoarea'):'Alege culoarea') +'"><div class="mxh">'+(window.TR?TR('Alege culoarea'):'Alege culoarea')+'</div><div class="mxsv" id="mxSV"><i id="mxKnob"></i></div><div class="mxl">'+(window.TR?TR('Nuanță'):'Nuanță')+'</div><input type="range" id="mxHue" min="0" max="360" step="1" value="0"><div class="mxprev"><i id="mxPrev"></i><b id="mxHex">#000000</b></div><div class="mxsw" id="mxSw"></div><div class="mxact"><button type="button" id="mxNo">'+(window.TR?TR('Renunță'):'Renunță')+'</button><button type="button" id="mxOk">'+(window.TR?TR('Gata'):'Gata')+'</button></div></div>';
 document.body.appendChild(box);
 pad=$('mxSV');knob=$('mxKnob');hue=$('mxHue');prev=$('mxPrev');hex=$('mxHex');sw=$('mxSw');
 ['#cc0000','#e65c00','#cca300','#267326','#0d7377','#0055cc','#4a148c','#99004d','#1a1408','#ffffff'].forEach(function(c){var b=document.createElement('button');b.type='button';b.style.background=c;b.setAttribute('aria-label',c);b.onclick=function(){fromHex(c);paint();push()};sw.appendChild(b)});
 var drag=0;
 pad.addEventListener('pointerdown',function(e){drag=1;try{pad.setPointerCapture(e.pointerId)}catch(_){}place(e);e.preventDefault()});
 pad.addEventListener('pointermove',function(e){if(drag)place(e)});
 pad.addEventListener('pointerup',function(){drag=0});
 pad.addEventListener('pointercancel',function(){drag=0});
 hue.addEventListener('input',function(){H=+hue.value||0;paint();push()});
 $('mxOk').onclick=function(){close()};
 $('mxNo').onclick=function(){done(false)};
 box.addEventListener('pointerdown',function(e){if(e.target===box)done(false)});
 var css=document.createElement('style');css.textContent='#mxPick{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;padding:12px}#mxPick[hidden]{display:none}.mxcard{width:min(420px,100%);background:#2a2d31;color:#f4f6f8;border-radius:16px;padding:14px 14px 12px;box-shadow:0 16px 40px rgba(0,0,0,.45)}.mxh{font:650 18px/1.2 system-ui,sans-serif;margin:0 0 10px}.mxsv{position:relative;height:180px;border-radius:12px;touch-action:none;overflow:hidden}#mxKnob{position:absolute;width:22px;height:22px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.55);transform:translate(-50%,-50%)}.mxl{margin:10px 0 4px;font-size:13px;opacity:.8}#mxHue{-webkit-appearance:none;appearance:none;width:100%;height:22px;border-radius:8px;border:0;margin:0;background:linear-gradient(90deg,#f00 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00 100%)}#mxHue::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:8px;background:#fff;border:2px solid #222;box-shadow:0 1px 4px rgba(0,0,0,.4)}.mxprev{display:flex;align-items:center;gap:10px;margin:12px 0 8px}#mxPrev{width:42px;height:42px;border-radius:10px;border:1px solid rgba(255,255,255,.35);flex:none}#mxHex{font:600 16px/1 ui-monospace,monospace;letter-spacing:.04em}.mxsw{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.mxsw button{width:32px;height:32px;border-radius:8px;border:1px solid rgba(255,255,255,.28);padding:0}.mxact{display:flex;gap:8px}.mxact button{flex:1;height:42px;border-radius:10px;border:0;font:650 15px/1 system-ui,sans-serif}#mxNo{background:#3c424a;color:#f4f6f8}#mxOk{background:#e8eaee;color:#1a1408}';
 document.head.appendChild(css);
 document.querySelectorAll('input[type=color]').forEach(arm);
 new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(!n||n.nodeType!==1)return;if(n.matches&&n.matches('input[type=color]'))arm(n);if(n.querySelectorAll)n.querySelectorAll('input[type=color]').forEach(arm)})})}).observe(document.documentElement,{childList:true,subtree:true})}
if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot);
function $(id){return document.getElementById(id)}
})();
