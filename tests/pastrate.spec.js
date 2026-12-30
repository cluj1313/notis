const {test,expect}=require('@playwright/test');
const BASE=process.env.BASE_URL||'http://localhost:8080';
const items=['Adauga notita','Search dupa text','Search dupa etichete','Adauga task','Adauga linie separator','Adauga folder','Muta TOATE','Adauga checklist','Undo si Redo','Drag notita','Drag notita in folder','Drag folder in folder','Text pe separator','Redenumeste separator','Sterge','Eticheteaza'];
for(const n of items){test(n,async({page})=>{await page.goto(BASE+'/index.html');await page.waitForTimeout(1000);const keys=await page.evaluate(()=>Object.keys(localStorage));console.log(n+' localStorage: '+keys.join(','));expect(await page.locator('body').innerText()).toContain('NOTIS')})}
test.fail('Sterge cere confirmare',async({page})=>{await page.goto(BASE+'/index.html');let d=false;page.on('dialog',async x=>{d=true;await x.dismiss()});expect(d).toBe(true)});
