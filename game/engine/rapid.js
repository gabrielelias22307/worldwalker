/* WORLDWALKER engine · ⚡ Rapid Fire (HistoryWalker): a 60-second round of quick questions on one topic, one unit, or a mix.
   Questions: window.WW_RAPID = { '1.1': [{ q, a: [right, wrong, wrong], why, skill, src }], ... } (apworld/rapid/*.js).
   3 answer buttons (keys 1-3 or A-C, or tap); a right answer scores 10 × the streak bonus (x2 after 3 in a row, x3 after 6);
   a wrong one costs 3 seconds and shows the right answer. At the end: score, best score (saved), the missed questions
   with why, and Copy my score. Opened in the one-file game by #rapid (pick), #rapid=1.2 (a topic) or #rapid=u1 (a unit). */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const L = t => WW.L(t);
  const ROUND = 60, PENALTY = 3, FLASH = 650;
  const bank = () => window.WW_RAPID || {};
  WW.rapidOn = () => !!Object.keys(bank()).length;
  WW.rapidHas = id => !!(bank()[id] && bank()[id].length);
  WW.goRapid = scope => { location.hash = 'rapid' + (scope ? '=' + scope : ''); location.reload(); };
  const cat = () => window.WW_CATALOG || [];
  const title = id => { const e = cat().find(x => x.id === id); return e ? L(e.title) : ''; };
  const scopeName = sc => sc === 'mix' ? 'Mix: every topic you have opened' : /^u\d$/.test(sc) ? L(WW.REALMS[+sc[1]]) : sc + ' · ' + title(sc);
  function pool(sc) {
    const b = bank(), s = WW.save || { episodes: {} };
    const ids = sc === 'mix' ? Object.keys(b).filter(id => s.episodes[id] || id === '1.1') : /^u\d$/.test(sc) ? Object.keys(b).filter(id => id[0] === sc[1]) : [sc];
    const list = []; ids.forEach(id => (b[id] || []).forEach((it, k) => list.push(Object.assign({ id, key: id + '#' + k }, it))));
    return list.length ? list : Object.keys(b).flatMap(id => b[id].map((it, k) => Object.assign({ id, key: id + '#' + k }, it)));
  }
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const best = sc => ((WW.save && WW.save.rapid) || {})[sc] || 0;
  function saveBest(sc, n) { const s = WW.save; if (!s) return false; s.rapid = s.rapid || {}; if (n <= (s.rapid[sc] || 0)) return false; s.rapid[sc] = n; WW.store && WW.store(); return true; }

  const CSS = `
  .rf{max-width:760px;margin:0 auto;padding:18px 14px 40px;color:#efe8ff;font:16px/1.45 system-ui,sans-serif}
  .rf h1{font-family:var(--pix,monospace);color:#f2c14e;font-size:26px;margin:4px 0 2px;letter-spacing:1px}
  .rf .sub{color:#c9bfe6;margin:0 0 14px}
  .rf .card{color:#efe8ff;background:#1e1636;border:3px solid #4a3a72;border-radius:10px;padding:16px;margin:12px 0;box-shadow:0 6px 0 #0d0819}
  .rf .scopes{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}
  .rf button{font:inherit;cursor:pointer}
  .rf .sc{background:#2a2048;color:#efe8ff;border:3px solid #5b4a8a;border-radius:8px;padding:10px;text-align:left;min-height:48px}
  .rf .sc b{display:block;color:#f2c14e}.rf .sc small{color:#c9bfe6}
  .rf .sc:hover,.rf .sc:focus{border-color:#f2c14e;outline:none}
  .rf .big{background:#f2c14e;color:#22202e;border:3px solid #000;border-radius:8px;padding:12px 26px;font-weight:800;font-size:20px;box-shadow:0 4px 0 #000}
  .rf .ghost{background:transparent;color:#efe8ff;border:2px solid #7a6aaa;border-radius:8px;padding:8px 14px;min-height:44px}
  .rf .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px}
  .rf .hud{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800;font-size:20px}
  .rf .time{flex:1;height:14px;background:#2a2048;border:2px solid #000;border-radius:8px;overflow:hidden;margin:0 6px}
  .rf .time i{display:block;height:100%;background:linear-gradient(90deg,#3fd17f,#f2c14e);transition:width .25s linear}
  .rf .time.low i{background:#e04848}
  .rf .streak{color:#ff9f43;min-width:92px;text-align:right}
  .rf .q{font-size:21px;font-weight:700;margin:6px 0 4px}
  .rf .src{background:#efe5c8;color:#2a2238;border-left:5px solid #c08a1e;border-radius:4px;padding:8px 10px;margin:8px 0;font-style:italic}
  .rf .tag{display:inline-block;font-size:12px;color:#c9bfe6;border:1px solid #5b4a8a;border-radius:10px;padding:1px 8px}
  .rf .ans{display:grid;gap:10px;margin-top:12px}
  .rf .ans button{display:flex;gap:12px;align-items:center;text-align:left;background:#fffbe8;color:#22202e;border:3px solid #000;border-radius:8px;padding:12px 14px;min-height:56px;font-size:17px;box-shadow:0 4px 0 #000}
  .rf .ans button .k{flex:none;width:30px;height:30px;border-radius:6px;background:#4a3a72;color:#fff;display:grid;place-items:center;font-weight:800}
  .rf .ans button.right{background:#c9f7d6;border-color:#1f8a4c}.rf .ans button.wrong{background:#ffd3cf;border-color:#b0392b}
  .rf .fb{min-height:24px;margin-top:10px;font-weight:700;color:#efe8ff;background:none;border:0;padding:0}.rf .fb.good{color:#7dffa8}.rf .fb.bad{color:#ffb3a8}
  .rf.shake .card{animation:rfshake .3s}@keyframes rfshake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .rf .pop{animation:rfpop .35s}@keyframes rfpop{0%{transform:scale(1)}50%{transform:scale(1.15)}100%{transform:scale(1)}}
  .rf .score{font-family:var(--pix,monospace);color:#f2c14e;font-size:44px;margin:4px 0}
  .rf .miss{border-top:1px solid #4a3a72;padding:8px 0}.rf .miss b{color:#7dffa8}
  .rf .credit{font-size:12px;color:#9a90b8;margin-top:20px}
  @media (prefers-reduced-motion:reduce){.rf.shake .card,.rf .pop{animation:none}}`;

  WW.rapid = (scope) => {
    if (!document.getElementById('rf-css')) { const st = document.createElement('style'); st.id = 'rf-css'; st.textContent = CSS; document.head.appendChild(st); }
    document.title = 'Rapid Fire · ' + ((WW.COURSE && WW.COURSE.name) || WW.TITLE);
    const root = document.getElementById('ww'); root.className = 'hw-hub';
    const calm = () => !!WW.calm;
    const toMap = () => { location.hash = ''; location.reload(); };
    let keyFn = null;
    document.onkeydown = e => keyFn && keyFn(e);

    // 1. pick what to practice
    function pick() {
      const s = WW.save || { episodes: {} }, b = bank();
      const units = WW.REALMS.slice(1).map((r, i) => 'u' + (i + 1)).filter(u => Object.keys(b).some(id => id[0] === u[1]));
      root.innerHTML = `<div class="rf"><h1>⚡ RAPID FIRE</h1><p class="sub">${ROUND} seconds. Answer as many as you can. 3 right in a row = double points, 6 = triple. A wrong answer costs ${PENALTY} seconds.</p>
        <div class="card"><b>Pick a round</b><div class="scopes" style="margin-top:10px">
          <button class="sc" data-s="mix"><b>🎲 Mix</b><small>every topic you have opened · best ${best('mix')}</small></button>
          ${units.map(u => `<button class="sc" data-s="${u}"><b>${esc(L(WW.REALMS[+u[1]]))}</b><small>best ${best(u)}</small></button>`).join('')}
        </div>
        <details style="margin-top:12px"><summary>One topic</summary><div class="scopes" style="margin-top:8px">${Object.keys(b).sort((x, y) => x.localeCompare(y, 'en', { numeric: true })).map(id => `<button class="sc" data-s="${id}"><b>${id}</b><small>${esc(title(id))} · best ${best(id)}</small></button>`).join('')}</div></details></div>
        <div class="row"><button class="ghost" id="rf-map">🗺️ World map</button></div>
        <p class="credit">Practice questions written for HistoryWalker on the AP World History: Modern topics (Units 1–4).</p></div>`;
      root.querySelectorAll('[data-s]').forEach(x => (x.onclick = () => ready(x.dataset.s)));
      root.querySelector('#rf-map').onclick = toMap;
      keyFn = null;
    }
    // 2. ready screen
    function ready(sc) {
      root.innerHTML = `<div class="rf"><h1>⚡ RAPID FIRE</h1><p class="sub">${esc(scopeName(sc))}</p>
        <div class="card" style="text-align:center"><p>Answer with <b>1</b>, <b>2</b>, <b>3</b> (or tap). Your best: <b>${best(sc)}</b></p>
        <button class="big" id="rf-go">▶ Start</button></div>
        <div class="row"><button class="ghost" id="rf-back">◀ Pick another round</button><button class="ghost" id="rf-map">🗺️ World map</button></div></div>`;
      root.querySelector('#rf-go').onclick = () => play(sc);
      root.querySelector('#rf-back').onclick = pick; root.querySelector('#rf-map').onclick = toMap;
      root.querySelector('#rf-go').focus();
      keyFn = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(sc); } };
    }
    // 3. the round
    function play(sc) {
      WW.audioInit && WW.audioInit();
      const deck = shuffle(pool(sc).slice());
      let i = 0, score = 0, streak = 0, right = 0, asked = 0, missed = [], left = ROUND * 1000, last = performance.now(), busy = false, over = false, timer = null;
      root.innerHTML = `<div class="rf"><div class="hud"><span>⏱️ <span id="rf-sec">${ROUND}</span></span><div class="time" id="rf-bar"><i style="width:100%"></i></div><span id="rf-score">0</span><span class="streak" id="rf-streak"></span></div>
        <div class="card" id="rf-card"></div></div>`;
      const card = root.querySelector('#rf-card'), bar = root.querySelector('#rf-bar'), sec = root.querySelector('#rf-sec'), scEl = root.querySelector('#rf-score'), stEl = root.querySelector('#rf-streak'), wrap = root.querySelector('.rf');
      const mult = () => streak >= 6 ? 3 : streak >= 3 ? 2 : 1;
      const hud = () => { scEl.textContent = score; stEl.textContent = streak >= 3 ? `🔥 ×${mult()}` : streak ? '🔥'.repeat(streak) : ''; };
      function tick() {
        const now = performance.now(); if (!busy) left -= now - last; last = now;
        const s = Math.max(0, left / 1000); sec.textContent = Math.ceil(s); bar.firstChild.style.width = (s / ROUND * 100) + '%'; bar.classList.toggle('low', s < 10);
        if (left <= 0 && !busy) return end();
        timer = requestAnimationFrame(tick);
      }
      function show() {
        if (i >= deck.length) { shuffle(deck); i = 0; }
        const it = deck[i], order = shuffle([0, 1, 2]);
        card.innerHTML = `<span class="tag">${esc(it.id)} · ${esc(title(it.id))}</span>${it.src ? `<div class="src">${esc(it.src)}</div>` : ''}<div class="q">${esc(it.q)}</div>
          <div class="ans">${order.map((k, n) => `<button data-k="${k}"><span class="k">${n + 1}</span><span>${esc(it.a[k])}</span></button>`).join('')}</div><div class="fb" id="rf-fb"></div>`;
        card.querySelectorAll('.ans button').forEach(b => (b.onclick = () => answer(+b.dataset.k)));
        keyFn = e => { const n = { 1: 0, 2: 1, 3: 2, a: 0, b: 1, c: 2 }[e.key.toLowerCase()]; if (n != null) { e.preventDefault(); const b = card.querySelectorAll('.ans button')[n]; if (b) b.click(); } };
      }
      function answer(k) {
        if (busy || over) return; busy = true; asked++;
        const it = deck[i], ok = k === 0, fb = card.querySelector('#rf-fb');
        card.querySelectorAll('.ans button').forEach(b => { const kk = +b.dataset.k; if (kk === 0) b.classList.add('right'); else if (kk === k) b.classList.add('wrong'); b.disabled = true; });
        if (ok) { right++; streak++; const gain = 10 * mult(); score += gain; fb.className = 'fb good'; fb.textContent = `+${gain}${mult() > 1 ? '  🔥 ×' + mult() : ''}`; WW.sfx && WW.sfx(streak % 3 === 0 ? 'coin' : 'good'); if (!calm()) { scEl.classList.remove('pop'); void scEl.offsetWidth; scEl.classList.add('pop'); } }
        else { streak = 0; left -= PENALTY * 1000; missed.push(it); fb.className = 'fb bad'; fb.textContent = `−${PENALTY} s · ${it.why || ''}`; WW.sfx && WW.sfx('bad'); if (!calm()) { wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake'); } }
        hud();
        setTimeout(() => { busy = false; last = performance.now(); i++; if (left <= 0) return end(); show(); }, ok ? FLASH : FLASH * 2.4);
      }
      function end() {
        if (over) return; over = true; cancelAnimationFrame(timer); keyFn = null;
        const isBest = saveBest(sc, score); WW.sfx && WW.sfx(isBest ? 'win' : 'gate');
        const name = (WW.save && WW.save.name) || '';
        const text = `HistoryWalker · Rapid Fire\n${name ? 'Name: ' + name + '\n' : ''}Round: ${scopeName(sc)}\nScore: ${score} (best ${Math.max(score, best(sc))})\nRight: ${right} of ${asked}\nDate: ${new Date().toISOString().slice(0, 10)}${missed.length ? '\nTo review: ' + [...new Set(missed.map(m => m.id))].join(', ') : ''}`;
        root.innerHTML = `<div class="rf"><h1>⚡ TIME!</h1><p class="sub">${esc(scopeName(sc))}</p>
          <div class="card" style="text-align:center"><div class="score">${score}</div><div>${right} right of ${asked}${isBest ? ' · <b style="color:#7dffa8">New best!</b>' : ` · best ${best(sc)}`}</div>
          <div class="row" style="justify-content:center"><button class="big" id="rf-again">↻ Play again</button><button class="ghost" id="rf-copy">📋 Copy my score</button></div><div id="rf-copied" class="sub" style="margin-top:6px"></div></div>
          ${missed.length ? `<div class="card"><b>Review the ones you missed</b>${missed.map(m => `<div class="miss"><div>${esc(m.q)}</div><div><b>✓ ${esc(m.a[0])}</b></div><div class="sub" style="margin:0">${esc(m.why || '')}</div></div>`).join('')}</div>` : ''}
          <div class="row"><button class="ghost" id="rf-back">◀ Pick another round</button><button class="ghost" id="rf-map">🗺️ World map</button></div></div>`;
        root.querySelector('#rf-again').onclick = () => play(sc);
        root.querySelector('#rf-back').onclick = pick; root.querySelector('#rf-map').onclick = toMap;
        root.querySelector('#rf-copy').onclick = () => {
          const done = () => (root.querySelector('#rf-copied').textContent = 'Copied! Paste it into the Canvas assignment.');
          if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => { prompt('Copy this:', text); }); else prompt('Copy this:', text);
        };
        root.querySelector('#rf-again').focus();
        WW.rapidLast = { score, right, asked, missed: missed.length, text };
      }
      hud(); show(); timer = requestAnimationFrame(tick);
    }
    if (scope && (scope === 'mix' || /^u\d$/.test(scope) || WW.rapidHas(scope))) ready(scope); else pick();
  };
})();
