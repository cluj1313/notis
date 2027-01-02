const {test,expect}=require('@playwright/test');
const BASE=process.env.BASE_URL||'http://localhost:8080';
// 2027-01-02: utilizatorul a ales doar redenumirea Magazine -> Carduri,
// blocarea cu PIN/amprenta ramane.
test('tabul Magazine se redenumeste Carduri',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');
  localStorage.setItem('ns_shopmig1','1');
  localStorage.setItem('ns_notetabs',JSON.stringify([
   {id:'note',name:'NOTIȚE',color:'#7fd4ff',kind:'note',items:[]},
   {id:'shop',name:'Magazine',color:'#e0a100',kind:'shop',items:[]}]));
  localStorage.setItem('ns_newsOb','true');localStorage.setItem('notis_demo_offered','1')});
 await page.goto(BASE+'/index.html');await page.waitForTimeout(1800);
 const r=await page.evaluate(()=>{const tabs=JSON.parse(localStorage.getItem('ns_notetabs')||'[]');
  return {nume:tabs.map(t=>t.name),textPagina:document.body.innerText.includes('Carduri'),
   magazine:document.body.innerText.includes('Magazine')}});
 console.log('taburi dupa redenumire: '+JSON.stringify(r));
 expect(r.nume).toContain('Carduri');expect(r.nume).not.toContain('Magazine')});
