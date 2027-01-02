const {test,expect}=require('@playwright/test');
const BASE=process.env.BASE_URL||'http://localhost:8080';
async function open(page){await page.goto(BASE+'/index.html');await page.waitForTimeout(1500)}
test('viteza schimba rotatia',async({page})=>{await open(page);
 const sec=await page.evaluate(async()=>{const out={};for(const s of ['slow','fast']){document.querySelector('#ssvBox [data-s="'+s+'"]').click();await new Promise(r=>setTimeout(r,300));out[s]=window.NSS.spdSec()}return out});
 console.log('spdSec slow/fast: '+JSON.stringify(sec));expect(sec.slow).toBe(8);expect(sec.fast).toBe(2)});
// Schimbat 2026-12-30: selecția confirmată pe telefon e vizibilă (fundal diferit),
// nu aria-pressed; testul verifică acum stilul calculat și mutarea selecției.
test('selectie vizibila protectie',async({page})=>{await open(page);
 const bg=async m=>page.evaluate(mm=>{const b=document.querySelector('#ssvBox [data-m="'+mm+'"]');return getComputedStyle(b).backgroundColor},m);
 await page.evaluate(()=>document.querySelector('#ssvBox [data-m="1"]').click());await page.waitForTimeout(1600);
 const sel1=await bg('1'),unsel=await bg('2');console.log('fundal selectat(1 min)='+sel1+' neselectat(2 min)='+unsel);
 // V. 791: selecția e albastru deschis #cfe6ff, nu albastrul plin #2f7fe0.
 expect(sel1).toBe('rgb(207, 230, 255)');expect(sel1).not.toBe(unsel);
 const st1=await page.evaluate(()=>{const cs=getComputedStyle(document.querySelector('#ssvBox [data-m="1"]'));return {color:cs.color,shadow:cs.boxShadow}});
 console.log('selectat text/contur: '+JSON.stringify(st1));
 expect(st1.color).toBe('rgb(11, 61, 122)');expect(st1.shadow).toContain('rgb(47, 127, 224)');
 await page.evaluate(()=>document.querySelector('#ssvBox [data-m="2"]').click());await page.waitForTimeout(1600);
 const sel2=await bg('2'),unsel1=await bg('1');console.log('dupa mutare: selectat(2 min)='+sel2+' neselectat(1 min)='+unsel1);
 expect(sel2).toBe('rgb(207, 230, 255)');expect(sel2).not.toBe(unsel1);expect(unsel1).toBe(unsel)});
test('checkbox sfaturi in caseta',async({page})=>{await page.addInitScript(()=>localStorage.setItem('notis_lang','ro'));await open(page);
 const g=await page.evaluate(()=>{const i=document.getElementById('ssTips');const l=i.closest('label');
  for(let e=document.getElementById('fSsv');e;e=e.parentElement){e.style.display='block';e.removeAttribute('hidden')}
  const r=i.getBoundingClientRect(),lr=l.getBoundingClientRect();
  const range=document.createRange();range.selectNodeContents(l);const tr=range.getBoundingClientRect();
  return {label:l.textContent.trim(),input:{x:r.x,y:r.y,w:r.width,h:r.height},labelBox:{x:lr.x,y:lr.y,w:lr.width,h:lr.height},text:{x:tr.x,y:tr.y,w:tr.width,h:tr.height}}});
 console.log('checkbox geometrie: '+JSON.stringify(g));
 expect(g.label).toContain('Afișează sfaturi');
 // bifa și textul trebuie să fie pe același rând, în aceeași casetă
 expect(Math.abs((g.input.y+g.input.h/2)-(g.text.y+g.text.h/2))).toBeLessThan(6)});
test('protectie porneste dupa durata setata',async({page})=>{await page.clock.install();
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_ssaver','1');localStorage.setItem('ns_ss3','1')});
 await page.goto(BASE+'/index.html');await page.clock.runFor(3000);
 await page.clock.fastForward(240000);await page.clock.runFor(2000);
 const on=await page.evaluate(()=>!!document.getElementById('nsSS'));console.log('protectie pornita dupa 1 min (clock): '+on);
 expect(on).toBe(true)});
test('protectie reporneste dupa atingere',async({page})=>{await page.clock.install();
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_ssaver','1');localStorage.setItem('ns_ss3','1')});
 await page.goto(BASE+'/index.html');await page.clock.runFor(3000);
 await page.clock.fastForward(240000);await page.clock.runFor(2000);
 expect(await page.evaluate(()=>!!document.getElementById('nsSS'))).toBe(true);
 await page.mouse.click(195,400);await page.clock.runFor(1000);
 const off=await page.evaluate(()=>!document.getElementById('nsSS'));console.log('dupa atingere, protectie oprita: '+off);
 await page.clock.fastForward(180000);await page.clock.runFor(2000);
 const on=await page.evaluate(()=>!!document.getElementById('nsSS'));console.log('repornita dupa urmatoarea perioada: '+on);
 expect(on).toBe(true)});
// Schimbat 2026-12-30: de la V. 788 resetul cere confirmare, deci testul
// confirmă întâi cu „Resetează” și abia apoi verifică toast-ul.
test('reseteaza sfaturile arata mesaj',async({page})=>{await page.addInitScript(()=>localStorage.setItem('notis_lang','ro'));await open(page);
 await page.evaluate(()=>document.getElementById('ssTipR').click());await page.waitForTimeout(600);
 await page.evaluate(()=>document.getElementById('cfOk').click());await page.waitForTimeout(600);
 const t=await page.locator('body').innerText();console.log('toast reset sfaturi prezent: '+t.includes('Sfaturile au fost resetate'));
 expect(t).toContain('Sfaturile au fost resetate')});
test('reseteaza sfaturile cere confirmare',async({page})=>{await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_tipseen','[1,2]')});await open(page);
 await page.evaluate(()=>document.getElementById('ssTipR').click());await page.waitForTimeout(600);
 const st=await page.evaluate(()=>({modal:document.getElementById('cfModal').classList.contains('show'),txt:document.querySelector('#cfModal .cftxt').textContent,no:document.getElementById('cfNo').textContent,ok:document.getElementById('cfOk').textContent,seen:localStorage.getItem('ns_tipseen')}));
 console.log('inainte de confirmare: '+JSON.stringify(st));
 expect(st.modal).toBe(true);expect(st.txt).toBe('Resetezi sfaturile?');expect(st.no).toBe('Nu');expect(st.ok).toBe('Resetează');expect(st.seen).toBe('[1,2]');
 await page.evaluate(()=>document.getElementById('cfNo').click());await page.waitForTimeout(300);
 const dupaNu=await page.evaluate(()=>localStorage.getItem('ns_tipseen'));
 console.log('dupa Nu: ns_tipseen='+dupaNu);expect(dupaNu).toBe('[1,2]');
 await page.evaluate(()=>document.getElementById('ssTipR').click());await page.waitForTimeout(600);
 await page.evaluate(()=>document.getElementById('cfOk').click());await page.waitForTimeout(600);
 const dupaReset=await page.evaluate(()=>localStorage.getItem('ns_tipseen'));
 console.log('dupa Reseteaza: ns_tipseen='+dupaReset);expect(dupaReset).toBe('[]')});

// Adăugat 2026-12-30: click-ul pe checkbox-ul #ssTips nu trebuie să deschidă
// confirmarea de reset; el schimbă doar ns_tipoff, ca înainte de V. 788.
test('checkbox sfaturi nu deschide confirmarea de reset',async({page})=>{await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_tipoff','false');localStorage.setItem('ns_tipseen','[1,2]')});await open(page);
 const before=await page.evaluate(()=>({checked:document.getElementById('ssTips').checked,tipoff:localStorage.getItem('ns_tipoff')}));
 await page.evaluate(()=>document.getElementById('ssTips').click());await page.waitForTimeout(600);
 const st=await page.evaluate(()=>({checked:document.getElementById('ssTips').checked,tipoff:localStorage.getItem('ns_tipoff'),seen:localStorage.getItem('ns_tipseen'),txt:document.querySelector('#cfModal .cftxt').textContent}));
 console.log('checkbox inainte: '+JSON.stringify(before)+' dupa click: '+JSON.stringify(st));
 expect(st.checked).toBe(!before.checked);
 expect(st.tipoff).toBe(before.checked?'true':'false');
 expect(st.seen).toBe('[1,2]');
 expect(st.txt).not.toBe('Resetezi sfaturile?')});

// Adăugate 2026-12-31 (V. 788, confirmate pe telefon, încă nereparate):
// 1) butoanele de durată/viteză dispar ~1 s la atingere, apoi se activează;
//    selecția trebuie să apară în <200 ms, pe același nod DOM, fără înlocuire.
test('butoanele protectie nu dispar la atingere',async({page})=>{await open(page);
 for(const sel of ['#ssvBox [data-m="2"]','#ssvBox [data-s="fast"]']){
  const r=await page.evaluate(async s=>{const b=document.querySelector(s);window.__nod=b;
   const t0=performance.now();b.click();
   let ms=null;while(performance.now()-t0<2000){const n=document.querySelector(s);
    if(n&&n.classList.contains('on')){ms=Math.round(performance.now()-t0);break}
    await new Promise(r=>setTimeout(r,10))}
   const n=document.querySelector(s);
   return {sel:s,ms:ms,acelasiNod:n===window.__nod,nodVechiConectat:window.__nod.isConnected}},sel);
  console.log('atingere buton: '+JSON.stringify(r));
  expect(r.ms).not.toBeNull();expect(r.ms).toBeLessThan(200);
  expect(r.acelasiNod).toBe(true)}});
// 2) moneda de protecție apare pe fundal întunecat, deși tema e luminoasă;
//    cu tema luminoasă, fundalul overlay-ului trebuie să fie luminos.
// V. 793: fundalul overlay-ului urmează tema reală, nu doar data-theme="light".
async function overlayTema(page,tema){await page.clock.install();
 await page.addInitScript(t=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_theme',JSON.stringify(t));localStorage.setItem('ns_prem','1');localStorage.setItem('ns_ssaver','1');localStorage.setItem('ns_ss3','1')},tema);
 await page.goto(BASE+'/index.html');await page.clock.runFor(3000);
 await page.clock.fastForward(240000);await page.clock.runFor(2000);
 return page.evaluate(()=>{const o=document.getElementById('nsSS');if(!o)return null;
  const bg=getComputedStyle(o).backgroundColor;const m=bg.match(/[\d.]+/g).map(Number);
  return {tema:document.documentElement.getAttribute('data-theme'),bg:bg,luminanta:(0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255}})}
test('moneda protectie pe fundal luminos in temele luminoase',async({browser})=>{
 for(const tema of ['light','prem','tus','salon']){const ctx=await browser.newContext();const page=await ctx.newPage();
  const r=await overlayTema(page,tema);console.log('overlay '+tema+': '+JSON.stringify(r));
  expect(r).not.toBeNull();expect(r.luminanta).toBeGreaterThan(0.5);await ctx.close()}});
test('moneda protectie pe fundal intunecat in temele inchise',async({browser})=>{
 for(const tema of ['color','dark','exc']){const ctx=await browser.newContext();const page=await ctx.newPage();
  const r=await overlayTema(page,tema);console.log('overlay '+tema+': '+JSON.stringify(r));
  expect(r).not.toBeNull();expect(r.luminanta).toBeLessThan(0.5);await ctx.close()}});
// 2027-01-02, poza de pe telefon: pe tema luminoasa pilulele si textele
// monedei sunt albe pe fundal deschis, abia se vad. Contrast masurat.
test('moneda pe tema luminoasa are text si pilule inchise la culoare',async({page})=>{
 await page.clock.install();
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_theme','"prem"');
  localStorage.setItem('ns_prem','1');localStorage.setItem('ns_ssaver','1');localStorage.setItem('ns_ss3','1')});
 await page.goto(BASE+'/index.html');await page.clock.runFor(3000);
 await page.clock.fastForward(240000);await page.clock.runFor(2000);
 const r=await page.evaluate(()=>{const lum=c=>{const m=c.match(/[\d.]+/g).map(Number);
   return (0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255};
  const g=sel=>{const e=document.querySelector(sel);if(!e)return null;const c=getComputedStyle(e);
   return {sel:sel,culoare:c.color,lumText:lum(c.color),chenar:c.borderTopColor,lumChenar:lum(c.borderTopColor)}};
  const o=document.getElementById('nsSS');
  return {fundal:o?getComputedStyle(o).backgroundColor:null,
   elemente:['#nsSS .nsTip b','#nsSS .nsTip p','#nsSS .nsHint','#nsSS .nsPill','#nsSS .nsDur','#nsSS .nsCk','#nsSS .nsBot small'].map(g)}});
 console.log('contrast moneda prem: '+JSON.stringify(r));
 expect(r.fundal).not.toBeNull();
 for(const e of r.elemente){expect(e,JSON.stringify(e)).not.toBeNull();
  expect(e.lumText,e.sel+' text').toBeLessThan(0.45);
  if(e.sel.includes('nsPill')||e.sel.includes('nsDur'))expect(e.lumChenar,e.sel+' chenar').toBeLessThan(0.6)}});
// 2027-01-02, poza de pe telefon dupa V. 795: varianta din boot.js are
// fundal inchis, dar a primit nsLight dupa tema corpului: carduri gri pe negru.
test('moneda din boot pe tema luminoasa are fundal luminos si text inchis',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_theme','"prem"');
  localStorage.setItem('ns_prem','1');localStorage.setItem('ns_newsOb','true');localStorage.setItem('notis_demo_offered','1')});
 await open(page);
 await page.evaluate(()=>{document.querySelectorAll('.modal.show').forEach(e=>e.classList.remove('show'));window.nssShow(1)});
 await page.waitForTimeout(600);
 const r=await page.evaluate(()=>{const lum=c=>{const m=c.match(/[\d.]+/g).map(Number);
   return (0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255};
  const o=document.getElementById('nsSS');const b=document.querySelector('#nsSS .nsTip b');
  return {clasa:o?o.className:null,fundal:o?getComputedStyle(o).backgroundColor:null,
   lumFundal:o?lum(getComputedStyle(o).backgroundColor):null,
   text:b?getComputedStyle(b).color:null,lumText:b?lum(getComputedStyle(b).color):null}});
 console.log('moneda boot prem: '+JSON.stringify(r));
 expect(r.fundal).not.toBeNull();
 // textul trebuie sa contrasteze cu fundalul real al overlay-ului
 expect(Math.abs(r.lumText-r.lumFundal)).toBeGreaterThan(0.4)});
// 2027-01-02, telefon: moneda apare pe alb dar se roteste repede,
// desi viteza e pe lenta. Durata animatiei trebuie sa fie cea setata.
test('moneda se roteste cu viteza setata, lenta implicit',async({page})=>{
 await page.clock.install();
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_theme','"prem"');
  localStorage.setItem('ns_prem','1');localStorage.setItem('ns_ssaver','1');localStorage.setItem('ns_ss3','1')});
 await page.goto(BASE+'/index.html');await page.clock.runFor(3000);
 await page.clock.fastForward(240000);await page.clock.runFor(2000);
 const r=await page.evaluate(()=>{const c=document.querySelector('#nsSS .nsCoin');
  return {spdSec:window.NSS.spdSec(),durata:c?getComputedStyle(c).animationDuration:null}});
 console.log('viteza moneda: '+JSON.stringify(r));
 expect(r.spdSec).toBe(8);expect(r.durata).toBe('8s')});
// 2027-01-02, telefon: revenind din fundal apare protectia, nu locul ramas.
// Timpul din fundal nu conteaza; doar ecranul deschis, neatinse minutele setate.
test('protectia nu porneste la revenirea din fundal',async({page})=>{
 await page.clock.install();
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_theme','"prem"');
  localStorage.setItem('ns_prem','1');localStorage.setItem('ns_ssaver','1');localStorage.setItem('ns_ss3','1')});
 await page.goto(BASE+'/index.html');await page.clock.runFor(3000);
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});
  document.dispatchEvent(new Event('visibilitychange'))});
 await page.clock.fastForward(600000);
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});
  document.dispatchEvent(new Event('visibilitychange'))});
 await page.clock.fastForward(10000);await page.clock.runFor(1000);
 const dupaRevenire=await page.evaluate(()=>document.querySelectorAll('#nsSS').length);
 console.log('dupa revenire din fundal #nsSS='+dupaRevenire);
 expect(dupaRevenire).toBe(0);
 await page.clock.fastForward(120000);await page.clock.runFor(2000);
 const dupaMinut=await page.evaluate(()=>document.querySelectorAll('#nsSS').length);
 console.log('dupa minutele setate pe ecran #nsSS='+dupaMinut);
 expect(dupaMinut).toBe(1)});
test('versiunea identica in toate locurile',async({page})=>{await open(page);
 const r=await page.evaluate(async()=>{const sw=await (await fetch('sw.js')).text();
  const core=await (await fetch('js/core.js')).text();
  return {shell:window.NOTIS_SHELL,rel:window.NOTIS_WEB_REL,
   sw:(sw.match(/notis-shell-v(\d+)/)||[])[1],core:(core.match(/'V\. (\d+)'/)||[])[1]}});
 console.log('versiuni: '+JSON.stringify(r));
 expect(String(r.shell)).toBe(r.sw);expect(r.rel).toBe('v'+r.sw);expect(r.core).toBe(r.sw)});

// Adăugat 2026-12-31: la click pe „Personalizat”, câmpul numeric pornește
// de la regula veche a lui draw(): durata personalizată curentă, altfel 10.
test('personalizat porneste de la 10 cu durata 1 min',async({page})=>{await open(page);
 await page.evaluate(()=>document.querySelector('#ssvBox [data-m="1"]').click());await page.waitForTimeout(300);
 await page.evaluate(()=>document.querySelector('#ssvBox [data-m="c"]').click());await page.waitForTimeout(300);
 const val=await page.evaluate(()=>document.querySelector('#ssvBox .ssCu input').value);
 console.log('camp personalizat dupa click, durata 1 min: '+val);
 expect(val).toBe('10')});
// Bug confirmat pe telefon V. 789: la click pe durată/viteză dispare ~1s
// și restul zonei din jur. Măsurăm simptomul vizibil: opacity/visibility
// pe #fSsv și părinți, la fiecare 50 ms timp de 1500 ms după click.
test('panou protectie nu dispare la click',async({page})=>{await page.addInitScript(()=>localStorage.setItem('notis_lang','ro'));await open(page);
 const r=await page.evaluate(async()=>{const sec=document.getElementById('fSsv');
  for(let e=sec;e;e=e.parentElement){e.style.display='block';e.removeAttribute('hidden')}
  const chain=[];for(let e=sec;e;e=e.parentElement){chain.push(e);if(e===document.body)break}
  const name=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'');
  const snap=()=>chain.map(e=>{const cs=getComputedStyle(e);
   return {op:cs.opacity,vis:cs.visibility,disp:cs.display,anim:e.getAnimations?e.getAnimations().length:-1,trans:cs.transitionDuration}});
  const rows=[];const base=snap();rows.push({t:'inainte',v:base});
  document.querySelector('#ssvBox [data-m="2"]').click();
  for(let t=0;t<=1500;t+=50){rows.push({t:t,v:snap()});await new Promise(r=>setTimeout(r,50))}
  const changes=[];for(const row of rows.slice(1))row.v.forEach((v,i)=>{
   if(v.op!==base[i].op||v.vis!==base[i].vis)changes.push('t='+row.t+' '+name(chain[i])+' opacity '+base[i].op+'->'+v.op+' visibility '+base[i].vis+'->'+v.vis)});
  // intervalul js/core.js:2584: stiluri in head + tick-uri (mutatii aria-pressed) in 5s
  const stylesBefore=document.head.querySelectorAll('style').length;
  let ticks=0;const mo=new MutationObserver(()=>ticks++);
  sec.querySelectorAll('button').forEach(b=>mo.observe(b,{attributes:true,attributeFilter:['aria-pressed']}));
  await new Promise(r=>setTimeout(r,5000));mo.disconnect();
  const stylesAfter=document.head.querySelectorAll('style').length;
  // sync(): rescrierea textContent cu acelasi text
  const bc=document.querySelector('#ssvBox [data-m="c"]');
  const txtBefore=bc.textContent,nodeBefore=bc.firstChild,rectBefore=bc.getBoundingClientRect().width;
  document.querySelector('#ssvBox [data-m="3"]').click();
  await new Promise(r=>setTimeout(r,300));
  const txtAfter=bc.textContent,nodeSame=bc.firstChild===nodeBefore,rectAfter=bc.getBoundingClientRect().width;
  return {names:chain.map(name),rows:rows,changes:changes,stylesBefore:stylesBefore,stylesAfter:stylesAfter,ticks:ticks,
   txtBefore:txtBefore,txtAfter:txtAfter,nodeSame:nodeSame,rectBefore:rectBefore,rectAfter:rectAfter}});
 console.log('elemente masurate: '+r.names.join(' < '));
 for(const row of r.rows)console.log('t='+row.t+'ms | '+row.v.map(v=>v.op+'/'+v.vis+'/'+v.disp+'/anim'+v.anim+'/trans'+v.trans).join(' | '));
 console.log('schimbari opacity/visibility: '+JSON.stringify(r.changes));
 console.log('style in head: inainte='+r.stylesBefore+' dupa 5s='+r.stylesAfter+' tick-uri interval in 5s='+r.ticks);
 console.log('sync textContent: inainte="'+r.txtBefore+'" dupa="'+r.txtAfter+'" acelasi nod text='+r.nodeSame+' latime buton '+r.rectBefore+'->'+r.rectAfter);
 expect(r.changes).toEqual([])});
// Atingere reală, ca pe telefon: hasTouch + tap, cu #modal deschis (clasa
// show), altfel MutationObserver-ul de peek curăță imediat și nu se vede durata.
test('panou protectie nu dispare la atingere',async({browser})=>{const ctx=await browser.newContext({hasTouch:true,viewport:{width:390,height:844}});
 const page=await ctx.newPage();await page.addInitScript(()=>localStorage.setItem('notis_lang','ro'));await open(page);
 const box=await page.evaluate(()=>{const sec=document.getElementById('fSsv');
  for(let e=sec;e;e=e.parentElement){e.style.display='block';e.removeAttribute('hidden')}
  const md=document.getElementById('modal');md.classList.add('show');md.style.zIndex='999999';const cf=document.getElementById('cfModal');if(cf)cf.classList.remove('show');
  const chain=[];for(let e=sec;e;e=e.parentElement){chain.push(e);if(e===document.body)break}
  window.__chain=chain;window.__rows=[];window.__t0=Date.now();
  window.__iv=setInterval(()=>{window.__rows.push({t:Date.now()-window.__t0,
   vis:chain.map(e=>getComputedStyle(e).visibility),
   op:chain.map(e=>getComputedStyle(e).opacity),
   modal:document.getElementById('modal').className})},50);
  const b=document.querySelector('#ssvBox [data-m="2"]');const r=b.getBoundingClientRect();
  return {x:r.x+r.width/2,y:r.y+r.height/2,rect:[r.x,r.y,r.width,r.height],hit:(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)||{}).outerHTML,names:chain.map(e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):''))}});
 console.log('buton rect='+JSON.stringify(box.rect)+' hit='+String(box.hit).slice(0,160));await page.touchscreen.tap(box.x,box.y);await page.waitForTimeout(1700);
 const r=await page.evaluate(()=>{clearInterval(window.__iv);return window.__rows});
 console.log('elemente masurate: '+box.names.join(' < '));
 for(const row of r)console.log('t='+row.t+'ms vis='+row.vis.join(',')+' op='+row.op.join(',')+' modal="'+row.modal+'"');
 const hidden=r.filter(row=>row.vis.some(v=>v==='hidden'));
 const dur=hidden.length?(hidden[hidden.length-1].t-hidden[0].t+50):0;
 console.log('randuri hidden='+hidden.length+' durata aprox='+dur+'ms primul='+(hidden[0]?hidden[0].t:'-')+' ultimul='+(hidden.length?hidden[hidden.length-1].t:'-'));
 const changes=[];for(const row of r)row.vis.forEach((v,i)=>{if(v==='hidden')changes.push('t='+row.t+' '+box.names[i]+' visibility hidden')});
 expect(changes).toEqual([]);await ctx.close()});

// Previzualizarea de temă rămâne: buton .bgc din Setări declanșează #modal.peek.
test('previzualizare tema declanseaza peek',async({page})=>{await open(page);
 const r=await page.evaluate(async()=>{const md=document.getElementById('modal');md.classList.add('show');
  const b=document.querySelector('#bgRow .bgc:not(.bgph)');if(!b)return {found:false};
  b.click();await new Promise(r=>setTimeout(r,200));
  return {found:true,modal:md.className,peek:md.classList.contains('peek')}});
 console.log('peek tema: '+JSON.stringify(r));
 expect(r.found).toBe(true);expect(r.peek).toBe(true)});
