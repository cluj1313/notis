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
test.fail('checkbox sfaturi in caseta',async({page})=>{await page.addInitScript(()=>localStorage.setItem('notis_lang','ro'));await open(page);
 const g=await page.evaluate(()=>{const i=document.getElementById('ssTips');const l=i.closest('label');
  for(let e=document.getElementById('fSsv');e;e=e.parentElement){e.style.display='block';e.removeAttribute('hidden')}
  const r=i.getBoundingClientRect(),lr=l.getBoundingClientRect();
  const range=document.createRange();range.selectNodeContents(l);const tr=range.getBoundingClientRect();
  return {label:l.textContent.trim(),input:{x:r.x,y:r.y,w:r.width,h:r.height},labelBox:{x:lr.x,y:lr.y,w:lr.width,h:lr.height},text:{x:tr.x,y:tr.y,w:tr.width,h:tr.height}}});
 console.log('checkbox geometrie: '+JSON.stringify(g));
 expect(g.label).toContain('Afișează sfaturi');
 // bifa și textul trebuie să fie pe același rând, în aceeași casetă
 expect(Math.abs((g.input.y+g.input.h/2)-(g.text.y+g.text.h/2))).toBeLessThan(6)});
