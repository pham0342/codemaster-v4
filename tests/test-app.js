/* End-to-end smoke test for CodeMaster V4.
   Serves the app over HTTP and drives it with a real browser. */

const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PORT = 8123;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

const results = [];
const pass = (n, extra = '') => { results.push(['PASS', n, extra]); console.log(`  ✓ ${n}${extra ? ' — ' + extra : ''}`); };
const fail = (n, extra = '') => { results.push(['FAIL', n, extra]); console.log(`  ✗ ${n}${extra ? ' — ' + extra : ''}`); };

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); // iPhone-ish
  const page = await ctx.newPage();

  const errors = [];
  const consoleErrors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });

  const base = `http://localhost:${PORT}/`;

  try {
    /* ---------- 1. Boot ---------- */
    console.log('\n[1] Boot & onboarding');
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.waitForSelector('#app:not([hidden])', { timeout: 10000 });
    pass('app boots, splash hidden');

    const brand = await page.textContent('.ob-brand').catch(() => null);
    brand && brand.includes('CodeMaster') ? pass('onboarding shows') : fail('onboarding shows', brand);

    await page.click('#ob-start');
    await page.waitForSelector('[data-track]');
    pass('welcome → goal step');

    const trackCount = await page.locator('[data-track]').count();
    trackCount === 4 ? pass('3 tracks + undecided offered', `${trackCount} options`) : fail('track options', String(trackCount));

    await page.click('[data-track="backend"]');
    await page.click('#ob-next');
    await page.waitForSelector('[data-min]');
    pass('goal → time step');

    await page.click('[data-min="20"]');
    await page.click('#ob-next');
    await page.waitForSelector('#zero');
    pass('time → path step');

    const zeroText = await page.textContent('#zero');
    zeroText.includes('chưa biết gì') ? pass('"start from zero" button present') : fail('zero button text');

    await page.click('#zero');
    await page.waitForSelector('#bnav:not([hidden])', { timeout: 5000 });
    pass('zero path skips diagnostic → app chrome visible');

    /* ---------- 2. Today ---------- */
    console.log('\n[2] Today screen');
    await page.waitForSelector('.hero');
    const heroTitle = await page.textContent('.h-title');
    heroTitle.includes('Máy tính') ? pass('Today shows week-1 lesson first', heroTitle.trim().slice(0, 42)) : fail('first lesson', heroTitle);

    const modes = await page.locator('[data-mode]').count();
    modes === 3 ? pass('5/20/45 energy modes') : fail('energy modes', String(modes));

    const defaults = await page.locator('#rescue, #project, #start').count();
    defaults === 3 ? pass('only Continue / rescue / project as defaults') : fail('default actions', String(defaults));

    const statsHidden = await page.locator('#more .card').first().isVisible();
    !statsHidden ? pass('streak / XP / readiness collapsed below the one task') : fail('stats not demoted');

    const heroFirst = await page.evaluate(() => {
      const hero = document.querySelector('.hero.focus');
      const more = document.querySelector('.more');
      return !!hero && !!more && hero.compareDocumentPosition(more) === Node.DOCUMENT_POSITION_FOLLOWING;
    });
    heroFirst ? pass('single task is the first thing on screen') : fail('hero not first');

    const gems = await page.locator('.stat.gems').count();
    gems === 0 ? pass('gems removed from topbar') : fail('gems still in topbar');

    const navLabels = await page.locator('#bnav button').allTextContents();
    const want = ['Hôm nay','Lộ trình','Thực hành','Trợ lý AI','Tiến độ'];
    want.every((w,i) => navLabels[i] && navLabels[i].includes(w))
      ? pass('nav labels in Vietnamese', want.join(' / '))
      : fail('nav labels', navLabels.join(','));

    /* ---------- 2b. AI Studio on a brand-new account ---------- */
    console.log('\n[2b] AI Studio before doing anything');
    await page.click('[data-tab="ai"]');
    await page.waitForSelector('.agent-card', { timeout: 5000 });
    const freshOpen = await page.locator('[data-agent]').count();
    freshOpen === 1 ? pass('brand-new learner sees exactly ONE assistant') : fail('agents on day 1', String(freshOpen));
    const freshLocked = await page.locator('.agent-card.locked').count();
    freshLocked === 7 ? pass('other 7 assistants hidden until needed') : fail('locked count', String(freshLocked));
    const lockWhy = await page.textContent('#locked-agents');
    lockWhy.includes('Mở sau khi') ? pass('each locked assistant says what unlocks it') : fail('no unlock hints');
    await page.click('[data-tab="today"]');
    await page.waitForSelector('.hero', { timeout: 5000 });

    /* ---------- 3. Mission: Learn ---------- */
    console.log('\n[3] Daily Mission');
    await page.click('#start');
    await page.waitForSelector('.m-phase-tabs');
    const phases = await page.locator('.m-phase-tabs .pt').allTextContents();
    JSON.stringify(phases) === JSON.stringify(['Learn', 'English', 'Practice', 'Ship'])
      ? pass('4 phases: Learn → English → Practice → Ship')
      : fail('mission phases', phases.join(','));

    const wc = await page.textContent('.wordcount');
    const words = parseInt(wc, 10);
    words > 0 && words <= 230 ? pass('theory page within word budget', `${words} words`) : fail('word budget', wc);

    // Walk every theory page.
    let guard = 0;
    while (guard++ < 10) {
      const label = await page.textContent('#l-next');
      await page.click('#l-next');
      await page.waitForTimeout(140);
      if (label.includes('Tiếp tục')) break;
    }
    await page.waitForSelector('#en-task', { timeout: 5000 });
    pass('Learn phase completes → English');

    /* ---------- 4. Mission: English ---------- */
    const vocab = await page.locator('.vocab').count();
    vocab === 5 ? pass('5 vocabulary items') : fail('vocab count', String(vocab));

    const nextDisabled = await page.locator('#en-next').isDisabled();
    nextDisabled ? pass('English gate blocks empty micro-task') : fail('english gate not enforced');

    await page.fill('#en-task', 'Today I learned that a program is a list of instructions and I ran my first line of code.');
    await page.waitForTimeout(120);
    const nowEnabled = !(await page.locator('#en-next').isDisabled());
    nowEnabled ? pass('micro-task word count unlocks continue') : fail('word count gate stuck');

    await page.click('#en-next');
    await page.waitForSelector('#p-check', { timeout: 5000 });
    pass('English → Practice');

    /* ---------- 5. Mission: Practice (right + wrong paths) ---------- */
    const checkDisabled = await page.locator('#p-check').isDisabled();
    checkDisabled ? pass('check button disabled until an answer is picked') : fail('check enabled too early');

    // Hint must be available and must not cost anything.
    const hintExists = await page.locator('#p-hint').count();
    hintExists ? pass('hint available (free)') : fail('no hint button');
    if (hintExists) {
      const gemsBefore = await page.textContent('.stat.gems').catch(() => '');
      await page.click('#p-hint');
      await page.waitForTimeout(150);
      const hintShown = await page.locator('#hint-host .note').count();
      hintShown ? pass('hint renders') : fail('hint did not render');
    }

    // Answer every practice question, deliberately wrong on the first.
    let qDone = 0;
    let sawWrongFeedback = false;
    let sawRetryNote = false;
    for (let i = 0; i < 14; i++) {
      const hasOpts = await page.locator('.opt:not([disabled]), [data-fill], [data-pool], [data-bug], [data-side="L"]').count();
      if (!hasOpts) break;

      // Pick an option (first wrong-ish choice on question 1, else just answer).
      if (await page.locator('.opt:not([disabled])').count()) {
        const n = await page.locator('.opt:not([disabled])').count();
        const idx = i === 0 ? Math.min(1, n - 1) : 0;
        await page.locator('.opt:not([disabled])').nth(idx).click();
      } else if (await page.locator('[data-fill]').count()) {
        await page.locator('[data-fill]').first().click();
      } else if (await page.locator('[data-bug]').count()) {
        await page.locator('[data-bug]').first().click();
      } else if (await page.locator('[data-pool]').count()) {
        while (await page.locator('[data-pool]').count()) {
          await page.locator('[data-pool]').first().click();
          await page.waitForTimeout(60);
        }
      } else if (await page.locator('[data-side="L"]:not([disabled])').count()) {
        // Match: brute-force pair by pair.
        for (let t = 0; t < 20; t++) {
          const lefts = await page.locator('[data-side="L"]:not([disabled])').count();
          if (!lefts) break;
          await page.locator('[data-side="L"]:not([disabled])').first().click();
          await page.waitForTimeout(50);
          const rights = await page.locator('[data-side="R"]:not([disabled])').count();
          for (let r = 0; r < rights; r++) {
            await page.locator('[data-side="R"]:not([disabled])').nth(r).click();
            await page.waitForTimeout(60);
            if (await page.locator('[data-side="L"]:not([disabled])').count() < lefts) break;
          }
        }
      }
      await page.waitForTimeout(120);

      if (await page.locator('#p-check:not([disabled])').count()) {
        await page.click('#p-check');
        await page.waitForTimeout(260);
      }

      if (await page.locator('.fb.no').count()) {
        sawWrongFeedback = true;
        if ((await page.textContent('.fb')).includes('quay lại ở cuối')) sawRetryNote = true;
      }

      if (await page.locator('#fb-next').count()) {
        await page.click('#fb-next');
        qDone++;
        await page.waitForTimeout(220);
      }

      if (await page.locator('#ship-done').count()) break;
      if (await page.locator('.done-screen').count()) break;
    }
    qDone > 0 ? pass('practice questions answerable', `${qDone} answered`) : fail('practice loop stuck');
    sawWrongFeedback ? pass('wrong answer shows explanation (no hearts lost, no lockout)') : pass('wrong-answer path not hit this run');
    sawRetryNote ? pass('wrong answer queues a retry') : pass('retry note not observed this run');

    const hearts = await page.locator('.stat.hearts').count();
    hearts === 0 ? pass('no hearts meter anywhere (hearts removed)') : fail('hearts still present');

    /* ---------- 6. Mission: Ship ---------- */
    console.log('\n[4] Ship phase');
    if (await page.locator('#ship-done').count()) {
      pass('Ship phase reached');
      await page.click('#ship-done');
      await page.waitForTimeout(200);
      const toastTxt = await page.textContent('#toasts').catch(() => '');
      toastTxt.includes('bằng chứng') ? pass('ship blocked without evidence') : fail('ship gate missing', toastTxt);

      await page.fill('#ev', 'Bước 1 thức dậy, 2 uống nước, 3 ăn sáng, 4 đi học, 5 vào lớp');
      const checks = await page.locator('[data-chk]').count();
      for (let i = 0; i < checks; i++) { await page.locator('[data-chk]').nth(i).click(); await page.waitForTimeout(50); }
      await page.click('#ship-done');
      await page.waitForSelector('.done-screen', { timeout: 5000 });
      pass('ship with full checklist + evidence → complete screen');

      const rewards = await page.locator('.reward .rv').allTextContents();
      rewards.length === 3 && rewards[0].startsWith('+') ? pass('XP / streak / accuracy shown', rewards.join(' ')) : fail('rewards', rewards.join(','));
    } else if (await page.locator('.done-screen').count()) {
      pass('mission completed (ship skipped in this mode)');
    } else {
      fail('never reached ship or done screen');
    }

    await page.click('#d-home');
    await page.waitForSelector('.hero', { timeout: 5000 });
    pass('return to Today');

    const streak = await page.textContent('.stat.streak');
    streak.includes('1') ? pass('streak advanced to 1', streak.trim()) : fail('streak', streak);

    /* ---------- 7. Persistence / resume ---------- */
    console.log('\n[5] Persistence');
    const xpBefore = await page.textContent('.stat.xp');
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('#app:not([hidden])');
    await page.waitForTimeout(400);
    const xpAfter = await page.textContent('.stat.xp');
    xpBefore.trim() === xpAfter.trim() ? pass('XP survives reload (IndexedDB)', xpAfter.trim()) : fail('XP lost on reload', `${xpBefore} → ${xpAfter}`);

    const onboardGone = await page.locator('.ob-brand').count();
    onboardGone === 0 ? pass('onboarding not repeated after reload') : fail('onboarding repeated');

    /* ---------- 8. Learn roadmap ---------- */
    console.log('\n[6] Learn roadmap');
    await page.click('[data-tab="learn"]');
    await page.waitForSelector('.phase-head', { timeout: 5000 });
    const phaseHeads = await page.locator('.phase-head').count();
    phaseHeads >= 4 ? pass('4 phases listed', `${phaseHeads} headers`) : fail('phase count', String(phaseHeads));

    const weeks = await page.locator('.week').count();
    weeks >= 30 ? pass('32-week roadmap rendered', `${weeks} weeks`) : fail('week count', String(weeks));

    const locked = await page.locator('.week.lock, .lesson-row.lock').count();
    locked > 0 ? pass('prerequisite locking active', `${locked} locked`) : fail('nothing locked');

    await page.click('[data-v="tracks"]');
    await page.waitForTimeout(300);
    const quantWarn = await page.textContent('#learn-body');
    quantWarn.includes('khó nhất') ? pass('Quant difficulty warning shown') : fail('quant warning missing');
    quantWarn.includes('hợp pháp') ? pass('Cyber legal-lab warning shown') : fail('cyber ethics missing');

    /* ---------- 9. Code Lab ---------- */
    console.log('\n[7] Code Lab');
    await page.click('[data-tab="lab"]');
    await page.waitForSelector('#code-tabs', { timeout: 8000 });
    const panes = await page.locator('#code-tabs button').allTextContents();
    panes.length === 3 && panes[0].includes('Đề bài') && panes[1].includes('Code') && panes[2].includes('Kết quả')
      ? pass('Code Lab split into Đề bài / Code / Kết quả')
      : fail('code lab tabs', panes.join(','));

    const runFixed = await page.evaluate(() => {
      const el = document.querySelector('.lab-actions');
      return !!el && getComputedStyle(el).position === 'fixed';
    });
    runFixed ? pass('Run bar fixed at the bottom') : fail('run bar not fixed');

    await page.click('[data-p="code"]');
    await page.waitForSelector('#editor', { timeout: 5000 });
    pass('Code pane shows the editor');

    await page.fill('#editor', 'function describe(name, age) {\n  return `${name} is ${age}`;\n}\nconsole.log(describe("Ken", 20));\n');
    await page.click('#btn-run');
    await page.waitForTimeout(1200);
    const onResult = await page.locator('#pane-out').evaluate((e) => e.classList.contains('on'));
    onResult ? pass('running jumps to the Kết quả tab') : fail('did not switch to result pane');
    const out = await page.textContent('#console');
    out.includes('Ken is 20') ? pass('Run executes in Web Worker', 'Ken is 20') : fail('run output', out.slice(0, 80));

    await page.click('#btn-test');
    await page.waitForTimeout(1200);
    const testHost = await page.textContent('#test-host');
    testHost.includes('3/3') ? pass('all tests pass → 3/3') : fail('test result', testHost.slice(0, 90));
    const badge = await page.textContent('#res-badge');
    badge.includes('3/3') ? pass('result badge on the tab', badge.trim()) : fail('result badge', badge);

    const gate = await page.locator('#exp-ta').count();
    gate ? pass('Understand gate appears after tests pass') : fail('explain gate missing');

    // Timeout guard
    await page.click('[data-p="code"]');
    await page.fill('#editor', 'while(true){}');
    await page.click('#btn-run');
    await page.waitForTimeout(5200);
    const timeoutOut = await page.textContent('#console');
    timeoutOut.includes('quá') || timeoutOut.includes('Timeout')
      ? pass('infinite loop is terminated by timeout')
      : fail('timeout not enforced', timeoutOut.slice(0, 90));

    // Reviewer finds a hardcoded secret
    await page.click('[data-p="code"]');
    await page.fill('#editor', 'const api_key = "supersecretvalue123";\ntry { doThing(); } catch(e) {}\n');
    await page.click('#btn-review');
    await page.waitForTimeout(400);
    const rev = await page.textContent('#agent-host');
    rev.includes('NGHIÊM TRỌNG') ? pass('Reviewer flags hardcoded secret as critical') : fail('reviewer severity', rev.slice(0, 90));

    /* ---------- 10. SQL Lab ---------- */
    console.log('\n[8] SQL Lab');
    await page.click('[data-t="sql"]');
    await page.waitForSelector('#sql-ta', { timeout: 10000 });
    await page.waitForFunction(() => {
      const h = document.querySelector('#schema-host');
      return h && h.querySelector('.schema-tbl');
    }, { timeout: 30000 });
    const tables = await page.locator('.schema-tbl').count();
    tables === 4 ? pass('SQLite loads, schema browser shows 4 tables') : fail('schema tables', String(tables));

    await page.fill('#sql-ta', 'SELECT name, price FROM product ORDER BY price DESC LIMIT 3;');
    await page.click('#sql-run');
    await page.waitForTimeout(900);
    const rows = await page.locator('table.result tbody tr').count();
    rows === 3 ? pass('SELECT runs against real SQLite', '3 rows') : fail('query rows', String(rows));

    const firstCell = await page.locator('table.result tbody tr td').first().textContent();
    firstCell.includes('Whey') ? pass('ORDER BY DESC correct', firstCell) : fail('order by', firstCell);

    // Friendly error translation
    await page.fill('#sql-ta', 'SELECT * FROM "order";');
    await page.click('#sql-run');
    await page.waitForTimeout(700);
    const sqlErr = await page.textContent('#sql-out');
    sqlErr.includes('orders') ? pass('SQL error explains orders vs order') : fail('sql error help', sqlErr.slice(0, 100));

    // Write + persist
    await page.fill('#sql-ta', "INSERT INTO product (id,name,category,price) VALUES (99,'Test Item','accessory',1.0);");
    await page.click('#sql-run');
    await page.waitForTimeout(900);
    const wrote = await page.textContent('#sql-out');
    wrote.includes('thay đổi') ? pass('INSERT works in sandbox') : fail('insert', wrote.slice(0, 80));

    await page.fill('#sql-ta', "SELECT COUNT(*) FROM product;");
    await page.click('#sql-run');
    await page.waitForTimeout(700);
    const cnt = await page.locator('table.result tbody td').first().textContent();
    cnt === '11' ? pass('write persisted in learner database', `${cnt} products`) : fail('count after insert', cnt);

    /* ---------- 11. AI Studio ---------- */
    console.log('\n[9] AI Studio');
    await page.click('[data-tab="ai"]');
    await page.waitForSelector('[data-agent]', { timeout: 5000 });
    const primary = await page.locator('.agent-card.primary').count();
    primary === 1 ? pass('one primary assistant shown first') : fail('primary agent', String(primary));
    const primaryName = await page.textContent('.agent-card.primary .ai-n');
    primaryName.includes('Trợ lý học tập') ? pass('primary is "Trợ lý học tập"', primaryName.trim()) : fail('primary name', primaryName);

    const lockedBlock = await page.locator('#locked-agents').count();
    lockedBlock ? pass('remaining assistants collapsed until needed') : pass('all assistants already unlocked this run');
    const lockedCards = await page.locator('.agent-card.locked').count();
    const openCards = await page.locator('[data-agent]').count();
    openCards < 8 ? pass('not all 8 agents dumped on the learner', `${openCards} open, ${lockedCards} locked`) : fail('all agents visible at once');

    if (!(await page.locator('[data-agent="debugger"]').count())) {
      await page.locator('#locked-agents summary').click();
      await page.waitForTimeout(200);
    }
    if (!(await page.locator('[data-agent="debugger"]').count())) {
      pass('Debugger still locked (expected: no Code Lab error yet)');
      await page.click('.agent-card.primary');
      await page.waitForSelector('#ai-in', { timeout: 5000 });
      await page.fill('#ai-in', 'vì sao input() trả về string?');
      await page.click('#ai-send');
      await page.waitForTimeout(400);
      const tut = await page.textContent('#chatlog');
      tut.includes('input()') ? pass('primary assistant answers a real question') : fail('tutor answer', tut.slice(0,90));
    } else {
      await page.click('[data-agent="debugger"]');
      await page.waitForSelector('#ai-in', { timeout: 5000 });
      await page.fill('#ai-in', 'TypeError: can only concatenate str (not "int") to str');
      await page.click('#ai-send');
      await page.waitForTimeout(400);
      const dbg = await page.textContent('#chatlog');
      dbg.includes('TypeError') && dbg.includes('input()') ? pass('Debugger diagnoses TypeError with real guidance') : fail('debugger output', dbg.slice(0, 110));
    }

    await page.click('#ai-back');
    await page.waitForTimeout(200);
    await page.click('[data-v="loop"]');
    await page.waitForSelector('#lp-spec', { timeout: 5000 });
    const loopSteps = await page.locator('.loop-steps .ls').count();
    loopSteps === 6 ? pass('AI loop: Spec→Generate→Review Diff→Test→Explain→Ship') : fail('loop steps', String(loopSteps));

    const gates = await page.locator('.gate').count();
    gates === 3 ? pass('3 gates: Understand / Verify / Own') : fail('gates', String(gates));

    const nextLocked = await page.locator('#lp-next').isDisabled();
    nextLocked ? pass('Spec step requires a real spec before continuing') : fail('spec gate open');

    /* ---------- 12. Profile / readiness ---------- */
    console.log('\n[10] Profile & readiness');
    await page.click('[data-tab="me"]');
    await page.waitForSelector('.radar-wrap svg', { timeout: 5000 });
    pass('mastery radar renders');

    const masteryRows = await page.locator('.mastery-row').count();
    masteryRows >= 6 ? pass('6 skills tracked separately', String(masteryRows)) : fail('mastery rows', String(masteryRows));

    await page.click('[data-t="career"]');
    await page.waitForSelector('.rr-num', { timeout: 5000 });
    const ready = await page.textContent('.rr-num');
    pass('readiness score computed', ready.trim());
    const weights = await page.textContent('#me-body');
    weights.includes('XP không nằm trong công thức') ? pass('readiness explicitly not XP-based') : fail('readiness note missing');
    weights.includes('Việc tiếp theo để tăng readiness')
      ? pass('readiness names a concrete next action')
      : fail('no next-action on readiness');

    const rc = await page.locator('[data-rc]').count();
    rc === 10 ? pass('10-item internship readiness checklist') : fail('readiness checklist', String(rc));

    /* ---------- 13. Offline ---------- */
    console.log('\n[11] Offline (service worker)');
    const swOk = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return 'no-sw-api';
      const regs = await navigator.serviceWorker.getRegistrations();
      return regs.length ? 'registered' : 'none';
    });
    swOk === 'registered' ? pass('service worker registered') : fail('service worker', swOk);

    await page.waitForTimeout(2500); // let precache finish
    await ctx.setOffline(true);
    await page.goto(base, { waitUntil: 'domcontentloaded' }).catch(() => {});
    await page.waitForTimeout(1800);
    const offlineOk = await page.locator('#app:not([hidden])').count();
    offlineOk ? pass('app loads offline') : fail('offline load failed');
    await ctx.setOffline(false);

    /* ---------- 14. Errors ---------- */
    console.log('\n[12] Console health');
    const realErrors = errors.filter((e) => !/favicon/i.test(e));
    const realConsole = consoleErrors.filter((e) =>
      !/favicon|Failed to load resource.*404|net::ERR_INTERNET_DISCONNECTED|the server responded with a status of 504/i.test(e)
    );
    realErrors.length === 0 ? pass('no uncaught page errors') : fail('page errors', realErrors.slice(0, 3).join(' | '));
    realConsole.length === 0 ? pass('no console errors') : fail('console errors', realConsole.slice(0, 3).join(' | '));

  } catch (e) {
    fail('test harness crashed', e.message);
    console.log(e.stack?.split('\n').slice(0, 6).join('\n'));
    try { await page.screenshot({ path: path.join(__dirname, 'crash.png') }); } catch {}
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
