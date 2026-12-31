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
 expect(sel1).not.toBe(unsel);
 await page.evaluate(()=>document.querySelector('#ssvBox [data-m="2"]').click());await page.waitForTimeout(1600);
 const sel2=await bg('2'),unsel1=await bg('1');console.log('dupa mutare: selectat(2 min)='+sel2+' neselectat(1 min)='+unsel1);
 expect(sel2).not.toBe(unsel1);expect(unsel1).toBe(unsel)});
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
test.fail('moneda protectie pe fundal luminos in tema luminoasa',async({page})=>{await page.clock.install();
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_theme','"light"');localStorage.setItem('ns_ssaver','1');localStorage.setItem('ns_ss3','1')});
 await page.goto(BASE+'/index.html');await page.clock.runFor(3000);
 await page.clock.fastForward(240000);await page.clock.runFor(2000);
 const r=await page.evaluate(()=>{const o=document.getElementById('nsSS');if(!o)return null;
  const bg=getComputedStyle(o).backgroundColor;const m=bg.match(/[\d.]+/g).map(Number);
  return {tema:document.documentElement.getAttribute('data-theme'),bg:bg,luminanta:(0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255}});
 console.log('overlay tema luminoasa: '+JSON.stringify(r));
 expect(r).not.toBeNull();expect(r.tema).toBe('light');expect(r.luminanta).toBeGreaterThan(0.5)});

// Adăugat 2026-12-31: la click pe „Personalizat”, câmpul numeric pornește
// de la regula veche a lui draw(): durata personalizată curentă, altfel 10.
test('personalizat porneste de la 10 cu durata 1 min',async({page})=>{await open(page);
 await page.evaluate(()=>document.querySelector('#ssvBox [data-m="1"]').click());await page.waitForTimeout(300);
 await page.evaluate(()=>document.querySelector('#ssvBox [data-m="c"]').click());await page.waitForTimeout(300);
 const val=await page.evaluate(()=>document.querySelector('#ssvBox .ssCu input').value);
 console.log('camp personalizat dupa click, durata 1 min: '+val);
 expect(val).toBe('10')});
// Bug confirmat pe telefon V. 789: la click pe durată/viteză dispare ~1s
// și restul zonei din jur, nu doar butoanele (fix-ul #309 a rezolvat nodurile butoanelor).
test.fail('panou protectie nu dispare la click',async({page})=>{await page.addInitScript(()=>localStorage.setItem('notis_lang','ro'));await open(page);
 const r=await page.evaluate(async()=>{const sec=document.getElementById('fSsv');
  for(let e=sec;e;e=e.parentElement){e.style.display='block';e.removeAttribute('hidden')}
  const removed=[];const obs=new MutationObserver(ms=>{for(const m of ms)for(const n of m.removedNodes)
   removed.push((n.nodeName||'?')+(n.id?'#'+n.id:'')+(n.className&&typeof n.className==='string'?'.'+n.className.split(' ').join('.'):'')+' "'+(n.textContent||'').trim().slice(0,40)+'"')});
  let root=sec;while(root.parentElement&&root.parentElement!==document.body)root=root.parentElement;
  obs.observe(root,{childList:true,subtree:true});
  const before=sec;
  document.querySelector('#ssvBox [data-m="2"]').click();
  await new Promise(r=>setTimeout(r,1500));obs.disconnect();
  return {sameContainer:document.getElementById('fSsv')===before,removed}});
 console.log('panou: acelasi container='+r.sameContainer+' noduri eliminate='+JSON.stringify(r.removed));
 expect(r.sameContainer).toBe(true);expect(r.removed).toEqual([])});
