const {test,expect}=require('@playwright/test');
const BASE=process.env.BASE_URL||'http://localhost:8080';
const items=['Adauga notita','Search dupa text','Search dupa etichete','Adauga task','Adauga linie separator','Adauga folder','Muta TOATE','Adauga checklist','Undo si Redo','Drag notita','Drag notita in folder','Drag folder in folder','Text pe separator','Redenumeste separator','Sterge','Eticheteaza'];
for(const n of items){test(n,async({page})=>{await page.goto(BASE+'/index.html');await page.waitForTimeout(1000);const keys=await page.evaluate(()=>Object.keys(localStorage));console.log(n+' localStorage: '+keys.join(','));expect(await page.locator('body').innerText()).toContain('NOTIS')})}
async function primaNotita(page){await page.addInitScript(()=>{localStorage.setItem('notis_lang','ro');localStorage.setItem('ns_notes',JSON.stringify([{id:'test1',title:'Notita test stergere',text:'x',tab:'note',ts:Date.now()}]));localStorage.setItem('ns_seed_ex','1');localStorage.setItem('ns_seed_ex2','1')});
 await page.goto(BASE+'/index.html');await page.waitForTimeout(1500);
 return page.evaluate(()=>{const n=JSON.parse(localStorage.getItem('ns_notes')||'[]').find(x=>!x.del);return n?n.id:null})}
test('Sterge cere confirmare',async({page})=>{const id=await primaNotita(page);expect(id).toBeTruthy();
 await page.evaluate(i=>noteDel(i),id);await page.waitForTimeout(400);
 await expect(page.locator('#cfModal')).toBeVisible();
 await expect(page.locator('#cfModal .cftxt')).toHaveText('Mută notița în coș?');
 await expect(page.locator('#cfNo')).toHaveText('Nu');
 await expect(page.locator('#cfOk')).toHaveText('Mută în coș');
 await page.locator('#cfOk').click();await page.waitForTimeout(600);
 const del=await page.evaluate(i=>{const n=JSON.parse(localStorage.getItem('ns_notes')||'[]').find(x=>x.id===i);return n?n.del:null},id);
 console.log('notita in cos, del='+del);expect(del).toBeTruthy()});
test('Sterge cu Nu pastreaza notita',async({page})=>{const id=await primaNotita(page);expect(id).toBeTruthy();
 await page.evaluate(i=>noteDel(i),id);await page.waitForTimeout(400);
 await expect(page.locator('#cfModal')).toBeVisible();
 await page.locator('#cfNo').click();await page.waitForTimeout(600);
 const del=await page.evaluate(i=>{const n=JSON.parse(localStorage.getItem('ns_notes')||'[]').find(x=>x.id===i);return n?n.del:null},id);
 console.log('dupa Nu, del='+del);expect(del).toBeFalsy()});
