// node tests/rapid.js   ⚡ Rapid Fire in the one-file HistoryWalker (dist/HistoryWalker.html; run tools/build-one.js apworld first):
// the map button opens it; a round plays with keys (Chromebook) and with taps (phone); right answers score with the streak
// bonus, wrong ones cost time; the end screen shows the score, saves the best, lists the missed ones, and Copy my score works.
// Also checks the question bank: every topic has questions, each with 3 answers, a why, and no answer much longer than the others.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'shots', 'rapid'); fs.mkdirSync(OUT, { recursive: true });
const FILE = 'file://' + path.join(ROOT, 'dist', 'HistoryWalker.html');
let failed = 0; const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) failed++; return c; };

// the bank
const box = { window: {} }; vm.createContext(box);
const dir = path.join(ROOT, 'apworld', 'rapid');
fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), box));
const B = box.window.WW_RAPID || {};
const topics = fs.readdirSync(path.join(ROOT, 'apworld', 'episodes')).filter(f => /^ep-\d+-\d+\.js$/.test(f)).map(f => f.slice(3, -3).replace('-', '.'));
console.log('Question bank');
const MIN = +(process.env.RAPID_MIN || 8);
const thin = topics.filter(t => !(B[t] && B[t].length >= MIN));
ok(!thin.length, `every topic has at least ${MIN} questions${thin.length ? ' — short: ' + thin.map(t => `${t} (${(B[t] || []).length})`).join(', ') : ''}`);
const all = Object.entries(B).flatMap(([t, l]) => l.map((q, i) => ({ t, i, ...q })));
const bad = all.filter(q => !q.q || !Array.isArray(q.a) || q.a.length !== 3 || q.a.some(x => !x || typeof x !== 'string') || !q.why);
ok(!bad.length, `every question has q, 3 answers and a why${bad.length ? ' — ' + bad.slice(0, 5).map(q => q.t + '#' + q.i).join(', ') : ''}`);
const long = all.filter(q => Array.isArray(q.a) && q.a.length === 3 && q.a[0].length > 1.6 * Math.max(q.a[1].length, q.a[2].length) && q.a[0].length > 25);
ok(long.length <= all.length * 0.03, `the right answer is rarely the longest by far (${long.length} of ${all.length})${long.length ? ' — ' + long.slice(0, 6).map(q => q.t + '#' + q.i).join(', ') : ''}`);
const dup = all.filter((q, i) => all.findIndex(o => o.q === q.q) !== i);
ok(!dup.length, `no repeated questions${dup.length ? ' — ' + dup.slice(0, 4).map(q => q.t + '#' + q.i).join(', ') : ''}`);
const same = all.filter(q => Array.isArray(q.a) && new Set(q.a.map(x => String(x).trim().toLowerCase())).size !== 3);
ok(!same.length, `three different answers each${same.length ? ' — ' + same.slice(0, 4).map(q => q.t + '#' + q.i).join(', ') : ''}`);
console.log(`  · ${all.length} questions in ${Object.keys(B).length} topics`);

async function round(p, how) {
  // answer: right, right, right (×2 streak), wrong, then right until time runs out
  let n = 0;
  for (let k = 0; k < 200; k++) {
    if (await p.locator('.rf .score').count()) break;
    const btns = p.locator('.rf .ans button:not([disabled])');
    if (!(await btns.count())) { await p.waitForTimeout(80); continue; }
    const order = await p.$$eval('.rf .ans button', bs => bs.map(b => +b.dataset.k));
    const want = n === 3 ? order.findIndex(k => k !== 0) : order.indexOf(0);
    if (how === 'keys') await p.keyboard.press(String(want + 1)); else await btns.nth(want).tap();
    n++;
    if (n === 3) { await p.waitForTimeout(250); await p.screenshot({ path: path.join(OUT, `${how}-streak.png`) }); }
    if (n === 4) { await p.waitForTimeout(250); await p.screenshot({ path: path.join(OUT, `${how}-wrong.png`) }); }
    await p.waitForTimeout(how === 'keys' ? 120 : 160);
  }
  return n;
}

(async () => {
  const b = await chromium.launch();
  for (const v of [{ how: 'keys', w: 1366, h: 768 }, { how: 'taps', w: 390, h: 844, touch: true }]) {
    console.log(`A round with ${v.how} (${v.w}×${v.h})`);
    const ctx = await b.newContext({ viewport: { width: v.w, height: v.h }, hasTouch: !!v.touch, isMobile: !!v.touch });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { // a quick round for the test: the clock runs 6× faster
      const now = performance.now.bind(performance); let t0 = null; performance.now = () => { const n = now(); if (t0 === null) t0 = n; return t0 + (n - t0) * 6; };
    });
    await p.goto(FILE); await p.evaluate(() => localStorage.clear()); await p.goto(FILE); await p.waitForTimeout(600);
    const btn = p.locator('#hw-rf');
    if (!ok(await btn.count() === 1, 'the world map has a ⚡ Rapid Fire button')) { await ctx.close(); continue; }
    if (v.touch) await btn.tap(); else await btn.click();
    await p.waitForSelector('.rf [data-s="mix"]'); await p.screenshot({ path: path.join(OUT, `${v.how}-pick.png`) });
    ok(await p.locator('.rf [data-s]').count() >= 5, 'the pick screen offers a mix, each unit and each topic');
    const pick = p.locator('.rf [data-s="u1"]'); if (v.touch) await pick.tap(); else await pick.click();
    await p.waitForSelector('#rf-go'); if (v.touch) await p.tap('#rf-go'); else await p.keyboard.press('Enter');
    await p.waitForSelector('.rf .ans button'); await p.screenshot({ path: path.join(OUT, `${v.how}-question.png`) });
    const fits = await p.evaluate(() => { const c = document.querySelector('.rf .card').getBoundingClientRect(), bs = [...document.querySelectorAll('.rf .ans button')]; return c.right <= innerWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1 && bs.every(x => x.getBoundingClientRect().height >= 44 && x.getBoundingClientRect().bottom <= innerHeight); });
    ok(fits, 'the question and its 3 big answer buttons fit the screen');
    const n = await round(p, v.how);
    await p.waitForSelector('.rf .score', { timeout: 20000 });
    await p.screenshot({ path: path.join(OUT, `${v.how}-end.png`), fullPage: true });
    const last = await p.evaluate(() => WW.rapidLast);
    ok(last && last.asked === n && last.right === n - 1 && last.missed === 1, `answered ${n}: ${last && last.right} right, ${last && last.missed} missed`);
    ok(last && last.score > (n - 1) * 10, `the streak bonus counted (score ${last && last.score} for ${last && last.right} right)`);
    ok(await p.locator('.rf .miss').count() === 1, 'the end screen lists the missed question with its answer');
    ok(await p.evaluate(() => (WW.save.rapid || {}).u1 > 0) && /New best/.test(await p.textContent('.rf')), 'the best score is saved');
    await p.evaluate(() => { navigator.clipboard.writeText = t => { window.__copied = t; return Promise.resolve(); }; });
    if (v.touch) await p.tap('#rf-copy'); else await p.click('#rf-copy');
    await p.waitForTimeout(200);
    ok(/Rapid Fire[\s\S]*Score: \d+/.test(await p.evaluate(() => window.__copied || '')), 'Copy my score copies the score for Canvas');
    ok(!errs.length, 'no page errors ' + errs.join(' | '));
    await ctx.close();
  }
  // a topic link and the finish-screen button
  console.log('Links');
  const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(FILE + '#rapid=1.1'); await p.waitForTimeout(500);
  ok(/1\.1/.test(await p.textContent('.rf .sub')) && await p.locator('#rf-go').count() === 1, '#rapid=1.1 opens a round on topic 1.1');
  const p2 = await b.newPage(); p2.on('pageerror', e => errs.push(e.message));
  await p2.goto(FILE + '#ep=1.1'); await p2.waitForTimeout(1200);
  const hasBtn = await p2.evaluate(() => { WW.ep.npcs.forEach(n => WW.run.talked.add(n.id)); WW.run.quest = 4; WW.run.challengeDone = true; WW.game.onChallengeDone(); WW.ui.finish(); return [...document.querySelectorAll('#ww-ov button')].some(b => /Rapid Fire 1\.1/.test(b.textContent)); });
  ok(hasBtn, 'the finish screen has "⚡ Rapid Fire 1.1"');
  ok(!errs.length, 'no page errors ' + errs.join(' | '));
  await b.close();
  console.log(failed ? failed + ' failed' : 'all good'); process.exitCode = failed ? 1 : 0;
})();
