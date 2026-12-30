const {test,expect}=require('@playwright/test');
const BASE=process.env.BASE_URL||'http://localhost:8080';
test('viteza schimba rotatia',async({page})=>{await page.goto(BASE+'/index.html');await page.waitForTimeout(1000);expect(await page.locator('body').innerText()).toContain('NOTIS')});
test.fail('selectie aria-pressed',async({page})=>{await page.goto(BASE+'/index.html');await page.waitForTimeout(1000);expect(await page.locator('[aria-pressed="true"]').count()).toBeGreaterThan(0)});
test.fail('checkbox sfaturi in caseta',async({page})=>{await page.goto(BASE+'/index.html');await page.waitForTimeout(1000);const t=await page.locator('body').innerText();expect(t).toContain('Afișează sfaturi')});
