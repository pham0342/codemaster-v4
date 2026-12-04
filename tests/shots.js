const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'); const PORT = 8126;
const MIME = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.wasm':'application/wasm','.txt':'text/plain' };
const server = http.createServer((req,res)=>{ let p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
  const f=path.join(ROOT,p); if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(res); });

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport:{width:390,height:900}, deviceScaleFactor:2 });
  const p = await ctx.newPage();
  const base = `http://localhost:${PORT}/`;
  const out = path.join(__dirname, 'shots');
  fs.mkdirSync(out, { recursive: true });
  const shot = async (n) => { await p.waitForTimeout(500); await p.screenshot({ path: `${out}/${n}.png` }); console.log('shot', n); };

  await p.goto(base, { waitUntil:'networkidle' });
  await p.waitForSelector('#app:not([hidden])');
  await shot('01-welcome');

  await p.click('#ob-start'); await p.waitForSelector('[data-track]'); await shot('02-goal');
  await p.click('[data-track="backend"]'); await p.click('#ob-next');
  await p.waitForSelector('[data-min]'); await p.click('[data-min="20"]'); await p.click('#ob-next');
  await p.waitForSelector('#zero'); await shot('03-path');
  await p.click('#zero'); await p.waitForSelector('.hero'); await shot('04-today');

  await p.click('#start'); await p.waitForSelector('#l-next'); await shot('05-learn');
  // last theory page shows outcomes + math
  for (let i=0;i<8;i++){ const l=await p.textContent('#l-next'); if(l.includes('Tiếp tục')) break; await p.click('#l-next'); await p.waitForTimeout(150); }
  await shot('06-learn-last');
  await p.click('#l-next'); await p.waitForSelector('#en-task'); await shot('07-english');
  await p.fill('#en-task','Today I learned that a program is a list of instructions and I ran my first line of code.');
  await p.click('#en-next'); await p.waitForSelector('#p-check'); await shot('08-practice');

  // get a wrong answer to show feedback
  const n = await p.locator('.opt:not([disabled])').count();
  await p.locator('.opt:not([disabled])').nth(Math.min(1,n-1)).click();
  await p.waitForTimeout(150); await p.click('#p-check'); await p.waitForTimeout(400);
  await shot('09-feedback-wrong');

  // walk to ship
  for (let i=0;i<16;i++){
    if (await p.locator('#fb-next').count()) { await p.click('#fb-next'); await p.waitForTimeout(260); }
    if (await p.locator('#ship-done').count()) break;
    if (await p.locator('.opt:not([disabled])').count()) { await p.locator('.opt:not([disabled])').first().click(); }
    else if (await p.locator('[data-fill]').count()) { await p.locator('[data-fill]').first().click(); }
    else if (await p.locator('[data-bug]').count()) { await p.locator('[data-bug]').first().click(); }
    else if (await p.locator('[data-pool]').count()) { while(await p.locator('[data-pool]').count()){ await p.locator('[data-pool]').first().click(); await p.waitForTimeout(60);} }
    else if (await p.locator('[data-side="L"]:not([disabled])').count()) {
      for(let t=0;t<20;t++){ const L=await p.locator('[data-side="L"]:not([disabled])').count(); if(!L)break;
        await p.locator('[data-side="L"]:not([disabled])').first().click(); await p.waitForTimeout(50);
        const R=await p.locator('[data-side="R"]:not([disabled])').count();
        for(let r=0;r<R;r++){ await p.locator('[data-side="R"]:not([disabled])').nth(r).click(); await p.waitForTimeout(60);
          if(await p.locator('[data-side="L"]:not([disabled])').count()<L) break; } } }
    await p.waitForTimeout(120);
    if (await p.locator('#p-check:not([disabled])').count()) { await p.click('#p-check'); await p.waitForTimeout(300); }
  }
  if (await p.locator('#ship-done').count()) {
    await shot('10-ship');
    await p.fill('#ev','Bước 1 thức dậy, 2 uống nước, 3 ăn sáng, 4 đi học, 5 vào lớp');
    const c = await p.locator('[data-chk]').count();
    for (let i=0;i<c;i++){ await p.locator('[data-chk]').nth(i).click(); await p.waitForTimeout(40); }
    await p.click('#ship-done'); await p.waitForSelector('.done-screen'); await shot('11-done');
    await p.click('#d-home'); await p.waitForSelector('.hero');
  }

  await p.click('[data-tab="learn"]'); await p.waitForSelector('.week'); await shot('12-roadmap');
  await p.click('[data-v="tracks"]'); await p.waitForTimeout(400); await shot('13-tracks');

  await p.click('[data-tab="ai"]'); await p.waitForSelector('.agent-card'); await shot('13b-agents-fresh');
  await p.click('[data-tab="lab"]'); await p.waitForSelector('#code-tabs'); await shot('14a-lab-brief');
  await p.click('[data-p="code"]'); await p.waitForSelector('#editor');
  await p.fill('#editor','function describe(name, age) {\n  return `${name} is ${age}`;\n}\nconsole.log(describe("Ken", 20));\n');
  await p.waitForTimeout(300); await shot('14b-lab-code');
  await p.click('#btn-test'); await p.waitForTimeout(1500); await shot('14c-lab-result');

  await p.click('[data-t="sql"]'); await p.waitForSelector('#sql-ta');
  await p.waitForFunction(()=>document.querySelector('.schema-tbl'),{timeout:30000});
  await p.locator('.schema-tbl-h').first().click();
  await p.fill('#sql-ta','SELECT c.name, COUNT(o.id) AS orders, SUM(o.total) AS spent\nFROM customer c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY spent DESC;');
  await p.click('#sql-run'); await p.waitForTimeout(1200); await shot('15-sqllab');

  await p.click('[data-tab="ai"]'); await p.waitForSelector('[data-agent]'); await shot('16-agents');
  if (await p.locator('#locked-agents').count()) { await p.locator('#locked-agents summary').click(); await p.waitForTimeout(300); await shot('16b-agents-locked'); }
  await p.click('.agent-card.primary'); await p.waitForSelector('#ai-in');
  await p.fill('#ai-in','vì sao input() trả về string?');
  await p.click('#ai-send'); await p.waitForTimeout(500); await shot('17-tutor');
  await p.click('#ai-back'); await p.waitForTimeout(200);
  await p.click('[data-v="loop"]'); await p.waitForSelector('#lp-spec'); await shot('18-ailoop');

  await p.click('[data-tab="me"]'); await p.waitForSelector('.radar-wrap svg'); await shot('19-profile');
  await p.click('[data-t="career"]'); await p.waitForSelector('.rr-num'); await shot('20-career');

  await b.close(); server.close();
  console.log('\ndone');
})();
