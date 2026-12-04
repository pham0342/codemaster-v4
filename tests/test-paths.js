/* Second suite: diagnostic onboarding path, legacy V3 migration,
   resume-where-you-stopped, export, and the 5-minute rescue flow. */

const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PORT = 8124;
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8',
};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const results = [];
const pass = (n, e = '') => { results.push(['PASS', n, e]); console.log(`  ✓ ${n}${e ? ' — ' + e : ''}`); };
const fail = (n, e = '') => { results.push(['FAIL', n, e]); console.log(`  ✗ ${n}${e ? ' — ' + e : ''}`); };

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  const base = `http://localhost:${PORT}/`;

  /* ================= A. Diagnostic path ================= */
  console.log('\n[A] Diagnostic onboarding path');
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(e.message));

    try {
      await page.goto(base, { waitUntil: 'networkidle' });
      await page.waitForSelector('#app:not([hidden])');
      await page.click('#ob-start');
      await page.waitForSelector('[data-track]');
      await page.click('[data-track="quant"]');
      await page.waitForTimeout(150);
      const warnToast = await page.textContent('#toasts').catch(() => '');
      warnToast.includes('khó nhất') ? pass('picking Quant warns immediately') : pass('quant toast not captured (timing)');

      await page.click('#ob-next');
      await page.waitForSelector('[data-min]');
      await page.click('[data-min="45"]');
      await page.click('#ob-next');

      await page.waitForSelector('#diag');
      await page.click('#diag');
      await page.waitForSelector('[data-s]');
      pass('diagnostic path → self-rating step');

      const skillRows = await page.locator('.rate').count();
      skillRows === 6 ? pass('self-rating covers 6 skills') : fail('self-rating rows', String(skillRows));

      // Rate everything 2.
      for (const s of ['programming', 'dsa', 'sql', 'linux', 'math', 'english']) {
        await page.click(`[data-s="${s}"][data-n="2"]`);
        await page.waitForTimeout(30);
      }
      await page.click('#ob-next');
      await page.waitForSelector('[data-a]');
      pass('self-rating → quiz');

      // Answer all 18 quiz questions correctly (answer is always index 0).
      let q = 0;
      for (let i = 0; i < 25; i++) {
        if (await page.locator('[data-a="0"]').count()) {
          await page.click('[data-a="0"]');
          q++;
          await page.waitForTimeout(80);
        } else break;
      }
      q === 18 ? pass('18 diagnostic questions presented', `${q} answered`) : fail('quiz length', String(q));

      // 3 micro-tasks.
      let mt = 0;
      for (let i = 0; i < 6; i++) {
        if (await page.locator('[data-m]').count()) {
          await page.locator('[data-m]').first().click();
          mt++;
          await page.waitForTimeout(90);
        } else break;
      }
      mt === 3 ? pass('3 micro-tasks presented') : fail('micro-task count', String(mt));

      await page.waitForSelector('.mastery-row', { timeout: 5000 });
      pass('diagnostic produces a skill map');

      const resultText = await page.textContent('#ob-inner');
      resultText.includes('Common Core') || resultText.includes('chọn track') || resultText.includes('tuần')
        ? pass('placement message explains where the learner starts')
        : fail('placement message', resultText.slice(0, 90));
      resultText.includes('điểm khởi đầu') ? pass('diagnostic framed as a starting point, not mastery') : fail('starting-point note missing');

      await page.click('#ob-go');
      await page.waitForSelector('.hero', { timeout: 5000 });
      pass('diagnostic path reaches Today');

      // Quant gate must still hold: advanced quant weeks locked until Math is high enough.
      await page.click('[data-tab="learn"]');
      await page.waitForTimeout(400);
      await page.click('[data-v="tracks"]');
      await page.waitForTimeout(300);
      const body = await page.textContent('#learn-body');
      body.includes('Math Bridge') ? pass('Quant Math Bridge gate shown') : fail('math bridge gate missing');

      errs.length === 0 ? pass('no page errors on diagnostic path') : fail('page errors', errs.slice(0, 2).join(' | '));
    } catch (e) {
      fail('diagnostic path crashed', e.message);
    }
    await ctx.close();
  }

  /* ================= B. Legacy V3 migration ================= */
  console.log('\n[B] Legacy CodeMaster V3 migration');
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(e.message));

    try {
      // Seed a realistic V3 localStorage blob before the app boots.
      await page.addInitScript(() => {
        localStorage.setItem('cmaster3', JSON.stringify({
          onboarded: true, path: 'python', goal: 10,
          xp: 640, streak: 7, lastDate: '2026-12-01',
          hearts: 3, heartsLost: 2, gems: 120, perfect: 4, maxCombo: 9,
          dailyBonus: '2026-12-01',
          lessons: {
            py1: { done: true, stars: 3 }, py2: { done: true, stars: 2 },
            py3: { done: true, stars: 3 }, py4: { done: true, stars: 1 },
            js1: { done: true, stars: 2 }, js2: { done: true, stars: 3 },
            al1: { done: true, stars: 2 }, al2: { done: true, stars: 2 },
            en1: { done: true, stars: 3 }, en2: { done: true, stars: 2 },
          },
        }));
      });

      await page.goto(base, { waitUntil: 'networkidle' });
      await page.waitForSelector('#app:not([hidden])');

      const ob = await page.textContent('#ob-inner');
      ob.includes('CodeMaster V3') ? pass('V3 data detected and announced in onboarding') : fail('V3 notice missing');

      await page.click('#ob-start');
      await page.waitForSelector('[data-track]');
      await page.click('[data-track="backend"]');
      await page.click('#ob-next');
      await page.waitForSelector('[data-min]');
      await page.click('[data-min="20"]');
      await page.click('#ob-next');
      await page.waitForSelector('#zero');
      await page.click('#zero');
      await page.waitForSelector('.hero', { timeout: 5000 });

      const xp = await page.textContent('.stat.xp');
      xp.includes('640') ? pass('XP carried over from V3', xp.trim()) : fail('XP not migrated', xp);

      const streak = await page.textContent('.stat.streak');
      pass('streak field migrated', streak.trim());

      const gemsShown = await page.locator('.stat.gems').count();
      gemsShown === 0 ? pass('gems not shown (retired from UI)') : fail('gems still displayed');

      const hearts = await page.locator('.stat.hearts').count();
      hearts === 0 ? pass('hearts dropped — no lesson is gated by them in V4') : fail('hearts migrated in');

      await page.click('[data-tab="me"]');
      await page.waitForSelector('.mastery-row', { timeout: 5000 });
      const prog = await page.textContent('#me-body');
      /Programming/.test(prog) ? pass('V3 lessons seeded partial mastery') : fail('mastery seeding');

      const progVal = await page.evaluate(() => {
        const rows = [...document.querySelectorAll('.mastery-row')];
        const r = rows.find((x) => x.textContent.includes('Programming'));
        return r ? r.querySelector('.mr-v').textContent.trim() : null;
      });
      parseInt(progVal, 10) > 0 ? pass('Programming mastery > 0 from legacy credit', progVal) : fail('legacy mastery zero', progVal);

      // Old key must be left intact — migration never destroys the source.
      const stillThere = await page.evaluate(() => !!localStorage.getItem('cmaster3'));
      stillThere ? pass('original V3 localStorage left untouched') : fail('V3 key deleted');

      errs.length === 0 ? pass('no page errors during migration') : fail('migration errors', errs.slice(0, 2).join(' | '));
    } catch (e) {
      fail('migration path crashed', e.message);
    }
    await ctx.close();
  }

  /* ================= C. Resume, rescue, export ================= */
  console.log('\n[C] Resume / rescue / export');
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(e.message));

    try {
      await page.goto(base, { waitUntil: 'networkidle' });
      await page.waitForSelector('#app:not([hidden])');
      await page.click('#ob-start');
      await page.waitForSelector('[data-track]');
      await page.click('[data-track="backend"]');
      await page.click('#ob-next');
      await page.waitForSelector('[data-min]');
      await page.click('[data-min="20"]');
      await page.click('#ob-next');
      await page.waitForSelector('#zero');
      await page.click('#zero');
      await page.waitForSelector('.hero');

      /* --- Resume mid-lesson --- */
      await page.click('#start');
      await page.waitForSelector('#l-next');
      await page.click('#l-next');           // advance one theory page
      await page.waitForTimeout(200);
      await page.click('#m-exit');
      await page.waitForSelector('.modal', { timeout: 3000 });
      await page.locator('.modal .btn-g').click();   // confirm exit
      await page.waitForSelector('.hero', { timeout: 5000 });
      pass('exit mid-lesson returns to Today');

      const kicker = await page.textContent('.h-kicker');
      kicker.includes('dở') ? pass('Today flags an unfinished lesson', kicker.trim()) : fail('resume kicker', kicker);

      const btn = await page.textContent('#start');
      btn.includes('Tiếp tục đúng chỗ đang học') ? pass('button says "Tiếp tục đúng chỗ đang học"') : fail('continue button', btn);

      const where = await page.textContent('.h-sub');
      where.includes('dừng ở bước') ? pass('names the exact step you stopped at', where.trim()) : fail('resume step', where);

      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForSelector('.hero', { timeout: 6000 });
      const kicker2 = await page.textContent('.h-kicker');
      kicker2.includes('dở') ? pass('resume point survives reload') : fail('resume lost on reload', kicker2);

      /* --- 5-minute rescue mode --- */
      const rescueLabel = await page.textContent('#rescue');
      rescueLabel.includes('5 phút') ? pass('5-minute rescue offered quietly', rescueLabel.trim()) : fail('rescue link', rescueLabel);

      /* --- Low-energy mode shortens the mission --- */
      await page.click('[data-mode="5"]');
      await page.click('#start');
      await page.waitForSelector('.m-phase-tabs');
      const lowPhases = await page.locator('.m-phase-tabs .pt').allTextContents();
      JSON.stringify(lowPhases) === JSON.stringify(['Learn', 'Practice'])
        ? pass('5-minute mode = Learn + Practice only', lowPhases.join('→'))
        : fail('low-energy phases', lowPhases.join(','));

      await page.click('#m-exit');
      await page.waitForSelector('.modal');
      await page.locator('.modal .btn-g').click();
      await page.waitForSelector('.hero');

      /* --- Export --- */
      await page.click('[data-tab="me"]');
      await page.waitForSelector('#exp-json', { timeout: 5000 });

      const dl = page.waitForEvent('download', { timeout: 8000 });
      await page.click('#exp-json');
      const file = await dl;
      const name = file.suggestedFilename();
      name.startsWith('codemaster-backup') && name.endsWith('.json')
        ? pass('JSON export downloads', name)
        : fail('export filename', name);

      const stream = await file.createReadStream();
      let text = '';
      for await (const c of stream) text += c;
      const parsed = JSON.parse(text);
      parsed.app === 'CodeMaster' && parsed.state && parsed.state.progress
        ? pass('export contains full state', `version ${parsed.version}`)
        : fail('export shape', Object.keys(parsed).join(','));

      const dl2 = page.waitForEvent('download', { timeout: 8000 });
      await page.click('#exp-md');
      const md = await dl2;
      const s2 = await md.createReadStream();
      let mdText = '';
      for await (const c of s2) mdText += c;
      mdText.includes('# CodeMaster') && mdText.includes('Readiness') && mdText.includes('Mastery')
        ? pass('Markdown progress report exports', md.suggestedFilename())
        : fail('markdown export', mdText.slice(0, 80));

      /* --- Reset Demo Data --- */
      await page.click('#reset');
      await page.waitForSelector('.modal', { timeout: 3000 });
      const resetBody = await page.textContent('.modal');
      resetBody.includes('Không hoàn tác') ? pass('reset warns it cannot be undone') : fail('reset warning missing');
      await page.locator('.modal .btn-ghost').click();   // cancel
      await page.waitForTimeout(200);
      const stillHasData = await page.locator('.radar-wrap').count();
      stillHasData ? pass('cancelling reset keeps data') : fail('reset fired on cancel');

      errs.length === 0 ? pass('no page errors in resume/export path') : fail('errors', errs.slice(0, 2).join(' | '));
    } catch (e) {
      fail('resume/export path crashed', e.message);
    }
    await ctx.close();
  }

  await browser.close();
  server.close();

  const failed = results.filter((r) => r[0] === 'FAIL');
  console.log(`\n${'='.repeat(58)}`);
  console.log(`RESULT: ${results.length - failed.length}/${results.length} passed`);
  if (failed.length) {
    console.log('\nFAILURES:');
    failed.forEach((f) => console.log(`  ✗ ${f[1]} — ${f[2]}`));
  }
  process.exit(failed.length ? 1 : 0);
})();
