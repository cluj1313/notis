const {test,expect}=require('@playwright/test');
const BASE=process.env.BASE_URL||'http://localhost:8080';
test('dialog PIN seif: cercurile centrate, fara suprapunere',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');
  localStorage.setItem('ns_newsOb','true');localStorage.setItem('notis_demo_offered','1')});
 await page.goto(BASE+'/index.html');await page.waitForTimeout(3000);
 await page.evaluate(()=>{document.querySelectorAll('.modal.show').forEach(e=>e.classList.remove('show'));
  pinShow({title:'Alege un PIN de 4 cifre',warn:true,done:()=>true})});
 await page.waitForTimeout(500);
 const r=await page.evaluate(()=>{const g=id=>{const e=document.getElementById(id),b=e.getBoundingClientRect();
   return{x:b.x,y:b.y,w:b.width,h:b.height,cx:b.x+b.width/2,bottom:b.bottom}};
  return{box:g('pinBox'),dots:g('pinDots'),msg:g('pinMsg'),warn:g('pinWarn'),cancel:g('pinCancel'),
   pozitie:getComputedStyle(document.getElementById('pinDots')).position}});
 console.log('geometrie PIN: '+JSON.stringify(r));
 expect(Math.abs(r.dots.cx-r.box.cx)).toBeLessThanOrEqual(2);
 expect(r.dots.bottom).toBeLessThanOrEqual(r.msg.y);
 expect(r.warn.bottom).toBeLessThanOrEqual(r.cancel.y)});
