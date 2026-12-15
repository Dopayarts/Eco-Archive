// Terminal side panel: specimen records, the turntable, and a command line.
EA.panel = (function () {
  const $ = id => document.getElementById(id);
  const out = $('out'), input = $('in'), viewer = $('viewer'), tabs = $('tabs');
  const tv = $('turn'), tctx = tv.getContext('2d', { willReadFrequently: true });
  const TW = tv.width, TH = tv.height;
  let tab = 'info', mode = 'plant', theta = 0.6, spin = 0.7, drag = null;
  let typing = null; // {el, text, i}
  let follow = true; // scroll to the newest line (commands) or stay at the top (records)
  let bodyEl = null;
  let focus = null; // {illnesses: [...]} or {section: key}: what the browse grid was showing

  // ---------- output ----------
  function clear() { out.textContent = ''; typing = null; queue.length = 0; }
  function type(text, cls) {
    const el = document.createElement('div');
    if (cls) el.className = cls;
    out.appendChild(el);
    if (typing) flush();
    typing = { el, text, i: 0 };
    if (EA.access) { EA.access.announce(text); if (EA.access.calm) flush(); }
    return el;
  }
  function scroll() { out.scrollTop = follow ? out.scrollHeight : 0; }
  function flush() { if (typing) { typing.el.textContent = typing.text; typing = null; } scroll(); }
  function tick() {
    if (!typing) return;
    typing.i = Math.min(typing.text.length, typing.i + 6);
    typing.el.textContent = typing.text.slice(0, typing.i) + (typing.i < typing.text.length ? '█' : '');
    if (typing.i >= typing.text.length) typing = null;
    scroll();
  }
  const queue = []; // lines waiting to be typed after the current one
  function say(text, cls, cb) { queue.push([text, cls, cb]); }
  function pump() { if (!typing && queue.length) { const [t, c, cb] = queue.shift(); const el = type(t, c); if (cb) cb(el); } }

  // ---------- content ----------
  const bar = (f, n = 12) => '[' + '#'.repeat(Math.round(f * n)).padEnd(n, '.') + ']';
  const days = d => d < 1 ? `${Math.round(d * 24)}H` : `${d.toFixed(1)} DAYS`;

  function header(p) {
    const sp = EA.species[p.spec.species], st = EA.lifecycle.state(p.spec, EA.clock.now());
    return `${sp.name}  //  ${sp.latin.toUpperCase()}\nBED ${p.spec.bed} · SPECIMEN #${String(p.spec.n).padStart(2, '0')} · ${st.label}`;
  }
  function body(p) {
    const sp = EA.species[p.spec.species], st = EA.lifecycle.state(p.spec, EA.clock.now());
    if (tab === 'info') {
      return `FAMILY  ${sp.family}\nORIGIN  ${sp.origin}\n${sp.local ? `LOCAL   ${sp.local}\n` : ''}HABIT   ${sp.kind === 'annual' ? 'ANNUAL' : 'PERENNIAL'}\n\n${sp.summary}\n\n` +
        sp.facts.map(f => '* ' + f).join('\n') + `\n\nLEAF: ${sp.leaf.note}`;
    }
    if (tab === 'uses') {
      // opened from a browse section: that section's uses come first
      const first = focus && focus.section ? EA.remedies.usesIn(p.spec.species, focus.section) : [];
      const S = first.length && EA.remedies.SECTIONS.find(x => x.key === focus.section);
      const rest = sp.uses.filter(u => !first.includes(u));
      return (S ? `[ ${S.title} ]\n` + first.map(([k, v]) => `> ${k}\n  ${v}`).join('\n\n') + (rest.length ? '\n\n[ OTHER USES ]\n' : '') : '') +
        rest.map(([k, v]) => `> ${k}\n  ${v}`).join('\n\n') +
        '\n\n-- RECORDED FOR EDUCATION ONLY. NOT MEDICAL ADVICE. --';
    }
    if (tab === 'remedy') return remedy(p);
    if (tab === 'history') return sp.history;
    // life cycle
    const now = EA.clock.now();
    let s = '';
    if (sp.kind === 'annual') {
      const len = sp.stages.reduce((a, x) => a + x.days, 0);
      s += `ANNUAL · ONE CYCLE = ${len} ARCHIVE DAYS (~${EA.clock.realSpan(len)} REAL)\n`;
      s += st.id === 'unsown' ? `SOWING IN ${days(st.daysLeft)}\n\n` : `CYCLE ${st.cycle} · AGE ${st.age.toFixed(1)} DAYS\n\n`;
      sp.stages.forEach((x, i) => {
        const mark = i < st.idx ? '[x]' : i === st.idx ? '[>]' : '[ ]';
        s += `${mark} ${x.label.padEnd(13)} ${String(x.days).padStart(3)}D` + (i === st.idx ? ' ' + bar(st.progress, 8) : '') + '\n';
      });
    } else {
      s += `PERENNIAL · FOLLOWS NIGERIA'S RAINY AND DRY SEASONS\nGROWTH CALENDAR ${EA.clock.date(EA.clock.doy(now))} · YEAR ${st.cycle} (DEMO SPEED)\n\n`;
      sp.seasons.forEach((x, i) => {
        const mark = i < st.idx ? '[x]' : i === st.idx ? '[>]' : '[ ]';
        s += `${mark} ${x.label.padEnd(17)} ${EA.clock.date(x.from)}-${EA.clock.date(x.to - 1)}` + (i === st.idx ? ' ' + bar(st.progress, 6) : '') + '\n';
      });
    }
    const cur = (sp.stages || sp.seasons)[st.idx];
    if (cur) s += `\nNOW: ${st.label}\n${cur.desc}\n`;
    s += `\nNEXT: ${st.next.label} IN ${days(st.daysLeft)} (~${EA.clock.realSpan(st.daysLeft)} REAL)`;
    return s;
  }

  // Illnesses a plant is used for, how it is prepared, and the actions those uses point to.
  function remedy(p) {
    const sp = EA.species[p.spec.species], r = EA.remedies.of(p.spec.species);
    const caution = sp.uses.filter(([k]) => k === 'CAUTION' || k === 'WARNING').map(([, v]) => '! ' + v);
    if (!r.treats.length) return 'NO MEDICINAL USE RECORDED FOR THIS PLANT.' + (caution.length ? '\n\nCAUTION\n' + caution.join('\n') : '');
    const want = (focus && focus.illnesses) || [];
    const preps = r.preparation.slice().sort((a, b) => want.some(w => b.for.includes(w)) - want.some(w => a.for.includes(w)));
    let s = 'USED FOR\n  ' + r.treats.map(t => want.includes(t) ? `[${t}]` : t).join(' · ') + '\n\n';
    if (r.properties.length) s += 'PROPERTIES (ACTIONS THESE USES POINT TO)\n' + r.properties.map(x => '  * ' + x).join('\n') + '\n\n';
    s += 'PREPARATION\n' + preps.map(x => {
      const how = x.method ? `${x.method}: ${EA.remedies.methodInfo(x.method)}` : 'NOT RECORDED';
      return `> FOR ${x.for.join(', ')}\n  PART    ${x.part || 'NOT RECORDED'}\n  METHOD  ${how}\n  SOURCE  "${x.note}"`;
    }).join('\n\n');
    if (caution.length) s += '\n\nCAUTION\n' + caution.join('\n');
    return s + '\n\n-- RECORDED FOR EDUCATION ONLY. NOT MEDICAL ADVICE. ' +
      (want.length ? `SEE A HEALTH WORKER FOR ${want[0]}.` : 'SEE A HEALTH WORKER BEFORE USING ANY PLANT AS MEDICINE.') + ' --';
  }

  function show(p, animate = true) {
    clear(); queue.length = 0; follow = false; bodyEl = null;
    if (EA.access) EA.access.stop();
    if (!p) {
      viewer.hidden = true; tabs.hidden = true;
      return;
    }
    viewer.hidden = false; tabs.hidden = false;
    const photos = EA.species[p.spec.species].photos || {}, gal = gallery(p.spec.species);
    viewer.querySelector('[data-mode=photo]').hidden = !gal.length;
    viewer.querySelector('[data-mode=flower]').hidden = !photos.flower;
    if ((mode === 'photo' && !gal.length) || (mode === 'flower' && !photos.flower)) mode = 'plant';
    for (const b of viewer.querySelectorAll('[data-step]')) b.hidden = !(mode === 'photo' && gal.length > 1);
    const healing = EA.remedies.of(p.spec.species).treats.length > 0;
    tabs.querySelector('[data-tab=remedy]').hidden = !healing;
    if (tab === 'remedy' && !healing) tab = 'uses';
    for (const b of tabs.querySelectorAll('button[data-tab]')) { b.classList.toggle('on', b.dataset.tab === tab); b.setAttribute('aria-pressed', b.dataset.tab === tab); }
    for (const b of viewer.querySelectorAll('button[data-mode]')) { b.classList.toggle('on', b.dataset.mode === mode); b.setAttribute('aria-pressed', b.dataset.mode === mode); }
    if (animate) { say(header(p), 'hd'); say(body(p), '', el => { bodyEl = el; }); }
    else { type(header(p), 'hd'); flush(); bodyEl = type(body(p)); flush(); }
  }

  // o: { tab, illnesses, section } when opened from the browse grid
  function select(p, o) {
    EA.identify.stop();
    EA.selected = p;
    focus = o && (o.illnesses || o.section) ? o : null;
    if (o && o.tab) tab = o.tab;
    if (EA.browse) EA.browse.mark(p);
    queue.length = 0;
    asking = null;
    if (p) { theta = 0.6; pic = 0; EA.garden.showPlant(p); }
    show(p);
    if (!p) { if (EA.browse && EA.browse.open) EA.browse.describe(); else welcome(); }
  }

  function welcome() {
    clear(); follow = true;
    say('ECO-ARCHIVE.OS 0.1  ::  LIVING SPECIMEN ARCHIVE', 'hd');
    say(`LIVE SINCE ${new Date(EA.config.LIVE_AT).toISOString().slice(0, 16).replace('T', ' ')} UTC\n` +
      `EVERY VISITOR SEES THE SAME GARDEN. CLOCK AND SEASONS: REAL NIGERIAN TIME.\nPLANTS GROW AT DEMO SPEED: 1 REAL HOUR = ${EA.config.DAYS_PER_REAL_HOUR} ARCHIVE DAY.`);
    say(list(true));
    say(`${EA.garden.visible().length} SPECIMENS ON ${Math.ceil(EA.garden.visible().length / EA.PLOT)} PLOTS. CLICK A PLANT, OR TYPE HELP.`);
  }
  function list(plotOnly, items) {
    const now = EA.clock.now();
    let ps = items || EA.garden.visible();
    if (plotOnly) ps = ps.filter(p => EA.garden.plotOf(p) === EA.garden.plot);
    return '  #  BED   SPECIMEN       STAGE\n' + ps.map(p => p.spec).map(s => {
      const st = EA.lifecycle.state(s, now);
      return `${String(s.n).padStart(3)}  ${s.bed.padEnd(5)} ${EA.species[s.species].name.padEnd(14)} ${st ? st.label : ''}`;
    }).join('\n');
  }

  // ---------- commands ----------
  const HELP = `COMMANDS
  LS            LIST ALL SPECIMENS
  OPEN <N|NAME> OPEN A SPECIMEN (EG. OPEN 3, OPEN MINT)
  INFO USES REMEDY HISTORY CYCLE   SWITCH TAB
  PLANT | LEAF  SWITCH TURNTABLE MODE
  SEARCH <WORDS> FIND PLANTS BY NAME, LOCAL NAME, LATIN OR USE
                (EG. SEARCH UGU, SEARCH MALARIA). FIND WORKS TOO
  TREAT <ILLNESS> PLANTS USED FOR AN ILLNESS, AS A GRID OF TURNTABLES
  ILLNESSES     LIST EVERY ILLNESS IN THE ARCHIVE
  BROWSE [NAME] READ BY USE: TREATMENT, COOKING, GARDENING, DYEING,
                PESTS, DECORATION, CRAFT, WOOD, CULTURE, NATURE
  SCAN          NAME A PLANT FROM A PHOTO (OFFLINE)
  LISTEN | STOP READ THE OPEN RECORD ALOUD, OR STOP READING
  CSV           DOWNLOAD EVERY PLANT'S DETAILS AS A SPREADSHEET
  TIME          SHOW THE CLOCK AND LAGOS WEATHER
  PEEK <DAYS>   PREVIEW THE GARDEN AHEAD (PEEK 0 TO RETURN)
  CREDITS       WHO MADE ECO-ARCHIVE
  CLOSE         BACK TO THE INDEX
  CLEAR         CLEAR THE SCREEN`;
  const SEARCH_HELP = `SEARCH <WORDS>
  LOOKS THROUGH EVERY PLANT'S NAME, LOCAL NAMES (YORUBA, IGBO, HAUSA...), LATIN NAME,
  FAMILY, USES AND HISTORY. NAME MATCHES COME FIRST.
  AN ILLNESS (MALARIA, COUGH, DIABETES...) OR A USE (COOKING, DYEING, PESTS...)
  OPENS A GRID OF THE PLANTS AS TURNTABLES. PICK ONE TO READ HOW IT IS USED.
  E.G. SEARCH EWEDU · SEARCH OCIMUM · SEARCH MALARIA · SEARCH SOUP LEAF`;
  // Plants whose text holds every word, best first: a match in the name beats one in the uses.
  function search(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const score = {};
    for (const [id, sp] of Object.entries(EA.species)) {
      const names = [sp.name, sp.latin, sp.local || '', sp.family || '', id.replace(/-/g, ' ')].join(' ').toLowerCase();
      const rest = [sp.summary || '', (sp.uses || []).flat().join(' '), sp.history || '', (sp.facts || []).join(' ')].join(' ').toLowerCase();
      let sc = 0;
      for (const w of words) { const n = names.includes(w) ? 3 : rest.includes(w) ? 1 : 0; if (!n) { sc = 0; break; } sc += n; }
      if (sc) score[id] = sc + (sp.name.toLowerCase().startsWith(words[0]) ? 2 : 0);
    }
    return EA.garden.visible().filter(p => score[p.spec.species]).sort((a, b) => score[b.spec.species] - score[a.spec.species]);
  }

  function illnesses() {
    const ill = EA.remedies.CONDITIONS.map(c => [c[0], EA.browse.count({ illnesses: [c[0]] })]).filter(x => x[1]);
    return 'ILLNESSES (PLANTS)\n' + ill.map(([n, k]) => `  ${n.padEnd(24)} ${String(k).padStart(3)}`).join('\n') + '\nTYPE TREAT <ILLNESS>, EG. TREAT MALARIA.';
  }
  function sections() {
    return 'BROWSE BY USE (PLANTS)\n' + EA.remedies.SECTIONS.map(S => `  ${S.key.toUpperCase().padEnd(12)} ${S.title.padEnd(22)} ${String(EA.browse.count({ section: S.key })).padStart(3)}`).join('\n') +
      '\nTYPE BROWSE <NAME>, EG. BROWSE DYEING.';
  }

  // A question typed into the terminal: the next line entered answers it.
  let asking = null;
  function ask(question, cb) { asking = cb; follow = true; say(question); input.focus(); }

  function run(cmd) {
    const [c, ...rest] = cmd.trim().toLowerCase().split(/\s+/);
    const arg = rest.join(' ');
    if (!c) return;
    // Commands that switch the view redraw the record instead of echoing.
    if (['info', 'uses', 'remedy', 'history', 'cycle'].includes(c) && !(c === 'remedy' && arg)) {
      tab = c; if (EA.selected) return show(EA.selected, false);
    } else if (c === 'plant' || c === 'leaf') {
      mode = c; if (EA.selected) return show(EA.selected, false);
    }
    follow = true;
    say('> ' + cmd, 'echo');
    if (c === 'help' || c === '?') return say(arg === 'search' || arg === 'find' ? SEARCH_HELP : arg === 'scan' ? EA.identify.about() : HELP);
    if (c === 'ls' || c === 'list') return say(list(false));
    if (c === 'credits' || c === 'credit' || c === 'about') { if (EA.credits) EA.credits.open(); return say(EA.credits ? EA.credits.TEXT : 'ECO-ARCHIVE IS A CREATION OF ALA PRAXIS COLLECTIVE.'); }
    if (c === 'csv' || c === 'export') {
      if (location.protocol === 'file:') return say('THE SPREADSHEET IS BUILT FOR THE WEBSITE: ' + EA.config.SYNC_URL + '/plants.csv');
      const a = document.createElement('a'); a.href = 'plants.csv'; a.download = 'eco-archive-plants.csv'; a.click();
      return say('DOWNLOADING PLANTS.CSV.');
    }
    if (c === 'treat' || c === 'remedy' || c === 'cure' || c === 'illness' || c === 'disease') {
      if (!arg) return say(illnesses());
      const ill = EA.remedies.match(arg);
      return ill.length ? EA.browse.illness(ill) : say(`NO ILLNESS CALLED ${arg.toUpperCase()} IN THE ARCHIVE.\n` + illnesses());
    }
    if (c === 'illnesses' || c === 'diseases' || c === 'conditions') return say(illnesses());
    if (c === 'browse' || c === 'sections' || c === 'section') {
      if (!arg) { EA.browse.home(); return say(sections()); }
      const S = EA.remedies.section(arg);
      return S ? EA.browse.section(S.key) : say('NO SUCH SECTION.\n' + sections());
    }
    if (c === 'find' || c === 'search') {
      if (!arg) return say(SEARCH_HELP);
      // an illness or a use opens the grid; anything else lists the plants
      const ill = EA.remedies.match(arg);
      if (ill.length && EA.browse.count({ illnesses: ill })) return EA.browse.illness(ill);
      const S = EA.remedies.section(arg);
      if (S && !search(arg).some(p => EA.species[p.spec.species].name.toLowerCase().startsWith(arg))) return EA.browse.section(S.key);
      const hits = search(arg);
      return say(hits.length ? list(false, hits) + '\nTYPE OPEN <#> TO VIEW ONE.' : 'NOTHING FOUND. TRY ANOTHER NAME, OR A USE LIKE MALARIA OR SOUP.');
    }
    if (c === 'scan' || c === 'identify' || c === 'id') {
      if (arg === 'info' || arg === 'about') return say(EA.identify.about());
      EA.identify.choose();
      return say('CHOOSE OR TAKE A PHOTO OF ONE PLANT. YOU CAN ALSO DROP A PHOTO ON THE WINDOW.');
    }
    if (c === 'clear') { clear(); queue.length = 0; return; }
    if (c === 'listen' || c === 'read' || c === 'speak') {
      if (!EA.access || !EA.access.canSpeak) return say('THIS BROWSER CANNOT READ ALOUD.');
      if (!EA.selected) return say('OPEN A SPECIMEN FIRST, THEN TYPE LISTEN.');
      EA.access.speak(header(EA.selected) + '\n\n' + body(EA.selected));
      return say('READING ALOUD. TYPE STOP TO STOP.');
    }
    if (c === 'stop' || c === 'quiet') { if (EA.access) EA.access.stop(); return say('STOPPED READING.'); }
    if (c === 'close' || c === 'exit') return select(null);
    if (c === 'time' || c === 'weather') {
      return say(`ARCHIVE ${EA.clock.stamp()}\n${EA.scene.describe()}\nARCHIVE DAYS GROWN SINCE LIVE: ${EA.clock.realDays().toFixed(2)} (1 PER REAL HOUR)` +
        '\nCLOCK, SEASONS AND DAY/NIGHT FOLLOW REAL NIGERIAN TIME: RAINS APR-OCT, DRY NOV-MAR, HARMATTAN DEC-FEB.' +
        (EA.clock.peek ? `\nPEEKING +${EA.clock.peek} DAYS AHEAD` : ''));
    }
    if (c === 'peek') {
      const n = parseFloat(arg);
      if (isNaN(n) || n < 0 || n > 3600) return say('USAGE: PEEK <DAYS>   (0-3600)');
      EA.clock.peek = n;
      return say(n ? `PREVIEWING THE GARDEN ${n} ARCHIVE DAYS AHEAD. THE SHARED CLOCK IS UNCHANGED.` : 'BACK TO THE PRESENT.');
    }
    if (['info', 'uses', 'history', 'cycle', 'plant', 'leaf'].includes(c)) return say('OPEN A SPECIMEN FIRST.');
    if (c === 'open' || c === 'cat') {
      const n = parseInt(arg, 10);
      const p = EA.garden.visible().find(q => q.spec.n === n || q.spec.bed.toLowerCase() === arg ||
        EA.species[q.spec.species].name.toLowerCase().startsWith(arg) || q.spec.species === arg ||
        (EA.species[q.spec.species].local || '').toLowerCase().split(/[ ,()]+/).includes(arg));
      return p ? select(p) : say('NO SUCH SPECIMEN. TRY LS.');
    }
    say(`UNKNOWN COMMAND: ${c.toUpperCase()}. TYPE HELP.`);
  }

  $('cmd').addEventListener('submit', e => {
    e.preventDefault(); const v = input.value; input.value = '';
    if (asking) { const cb = asking; asking = null; follow = true; say('> ' + (v || '(ENTER)'), 'echo'); return cb(v.trim()); }
    run(v);
  });
  tabs.addEventListener('click', e => { const t = e.target.dataset.tab; if (t) { tab = t; show(EA.selected, false); } });
  viewer.addEventListener('click', e => {
    const m = e.target.dataset.mode, step = +e.target.dataset.step;
    if (m) { mode = m; show(EA.selected, false); }
    if (step) pic += step;
  });

  // Photos of a plant: the archive's own, then scans confirmed by an admin (leaves, whole
  // plants, varieties), scrolled with [<] [>] in PHOTO mode.
  let pic = 0;
  function gallery(id) {
    const ph = (EA.species[id] && EA.species[id].photos) || {};
    return (ph.plant ? [{ src: ph.plant, caption: 'PLANT' }] : []).concat(EA.identify.photosOf(id));
  }
  out.addEventListener('click', () => { flush(); while (queue.length) { pump(); flush(); } });

  // ---------- turntable ----------
  tv.addEventListener('pointerdown', e => { drag = { x: e.clientX, t: theta }; tv.setPointerCapture(e.pointerId); });
  tv.addEventListener('pointermove', e => { if (drag) theta = drag.t + (e.clientX - drag.x) * 0.02; });
  tv.addEventListener('pointerup', () => { drag = null; });

  const pictures = {};
  function picture(src) { if (!pictures[src]) { pictures[src] = new Image(); pictures[src].src = src; } return pictures[src]; }

  function drawTurntable(dt, t) {
    const p = EA.selected;
    if (!p) { if (EA.identify.draw(tctx, TW, TH, dt)) EA.scene.recolor(tctx, TW, TH); return; }
    if (!drag) theta += dt * spin;
    const pal = EA.config.PAL_HEX;
    tctx.fillStyle = pal[0]; tctx.fillRect(0, 0, TW, TH);
    // floor grid
    tctx.fillStyle = pal[1];
    for (let x = 0; x < TW; x += 8) tctx.fillRect(x, 0, 1, TH);
    for (let y = 0; y < TH; y += 8) tctx.fillRect(0, y, TW, 1);
    tctx.fillStyle = pal[0]; tctx.fillRect(4, 4, TW - 8, TH - 8);
    // photos taken of the real plant, as pixel art
    const photos = EA.species[p.spec.species].photos || {};
    const gal = mode === 'photo' ? gallery(p.spec.species) : [], at = gal.length ? ((pic % gal.length) + gal.length) % gal.length : 0;
    const item = gal[at], label = item && (gal.length > 1 ? `${at + 1}/${gal.length} ` : '') + item.caption;
    if (item && item.scan) { // a scan photo, dithered into the four greens
      const cv = EA.identify.pixelated(item.src, TW, TH);
      if (cv) tctx.drawImage(cv, 0, 0); else EA.font.draw(tctx, 'LOADING PHOTO', TW / 2 - 25, TH / 2, 2);
      tctx.fillStyle = pal[0]; tctx.fillRect(0, TH - 11, TW, 11);
      EA.font.draw(tctx, label.slice(0, 26), 6, TH - 9, 2);
      EA.scene.recolor(tctx, TW, TH);
      return;
    }
    const still = item ? item.src : mode === 'flower' ? photos.flower : null;
    const card = mode === 'leaf' && photos.leaf;
    if (still || card) {
      const img = picture(still || card);
      if (img.complete && img.naturalWidth) {
        const k = Math.min((TW - 12) / img.naturalWidth, (TH - 20) / img.naturalHeight), w = img.naturalWidth * k, h = img.naturalHeight * k;
        tctx.imageSmoothingEnabled = false;
        if (still) tctx.drawImage(img, Math.round((TW - w) / 2), Math.round((TH - 10 - h) / 2), Math.round(w), Math.round(h));
        else { // the photographed leaf spins like a card
          const sx = Math.cos(theta), cw = Math.max(1, Math.abs(w * sx));
          tctx.save(); tctx.translate(TW / 2, 0); if (sx < 0) tctx.scale(-1, 1);
          tctx.drawImage(img, Math.round(-cw / 2), Math.round((TH - 10 - h) / 2), Math.round(cw), Math.round(h));
          tctx.restore();
        }
      }
      EA.font.draw(tctx, still ? (mode === 'photo' ? label.slice(0, 26) : 'FLOWER PHOTO') : 'LEAF PHOTO', 6, TH - 9, 2);
      EA.scene.recolor(tctx, TW, TH);
      return;
    }
    drawModel(tctx, TW, TH, p, theta, mode);
  }

  // The 3D model of a specimen, spinning on its pedestal: used by the turntable and by
  // the browse grid's small turntables. Sizes are for a 128 px canvas and scale with W.
  function drawModel(tctx, TW, TH, p, theta, mode = 'plant', cache) {
    const k = TW / 128, pal = EA.config.PAL_HEX;
    let prims, scale, cy;
    if (mode === 'leaf') {
      prims = EA.model.leafModel(p.spec.species); scale = 92 * k; cy = TH / 2 + 4 * k;
    } else {
      const st = EA.lifecycle.state(p.spec, EA.clock.now());
      prims = cache ? cache(st) : EA.model.plant(p.spec, st);
      let top = 0.2, wide = 0.2;
      const reach = v => { top = Math.max(top, v[1]); wide = Math.max(wide, Math.hypot(v[0], v[2])); };
      for (const q of prims) {
        if (q.t === 'stem') q.pts.forEach(reach);
        if (q.t === 'leaf') reach([q.base[0] + q.dir[0] * q.len, q.base[1] + q.dir[1] * q.len, q.base[2] + q.dir[2] * q.len]);
        if (q.t === 'blob') reach(q.p);
      }
      scale = Math.min(110 * k, (TH - 30 * k) / top, (TW / 2 - 6 * k) / wide); cy = TH - 16 * k;
      // pedestal
      tctx.fillStyle = pal[1]; tctx.beginPath(); tctx.ellipse(TW / 2, cy + 3 * k, 30 * k, 7 * k, 0, 0, 7); tctx.fill();
      tctx.fillStyle = pal[2]; tctx.beginPath(); tctx.ellipse(TW / 2, cy, 30 * k, 7 * k, 0, 0, 7); tctx.fill();
      tctx.fillStyle = pal[1]; tctx.beginPath(); tctx.ellipse(TW / 2, cy, 22 * k, 4.5 * k, 0, 0, 7); tctx.fill();
      tctx.fillStyle = pal[0];
      for (let i = 0; i < 8; i++) { const a = theta + i * Math.PI / 4; tctx.fillRect(Math.round(TW / 2 + Math.cos(a) * 26 * k), Math.round(cy + Math.sin(a) * 5.5 * k), 1, 1); }
      if (st.id === 'unsown') EA.font.draw(tctx, 'NOT YET SOWN', TW / 2 - 23, TH / 2, 2);
    }
    const id = p.spec.species, st = EA.lifecycle.state(p.spec, EA.clock.now());
    const leafFile = mode === 'leaf' && EA.archive.scenes[id] && EA.archive.scenes[id].leaf;
    if (leafFile || (mode === 'plant' && EA.archive.has(id) && !['unsown', 'seed', 'sprout'].includes(st.id))) {
      // a species archived from a 3D file
      if (leafFile) EA.archive.draw(tctx, TW, TH, leafFile, { theta, tilt: 0.15, scale: 92 * k, cx: TW / 2, cy: TH / 2 + 4 * k, levels: [1, 2, 3] });
      else if (EA.archive.ready(id)) EA.archive.draw(tctx, TW, TH, EA.archive.modelFor(id, st.id),
        { theta, tilt: 0.3, scale: TH - 34 * k, cx: TW / 2, cy, g: st.g, levels: [1, 2, 3] });
      else EA.font.draw(tctx, 'LOADING MODEL', TW / 2 - 25, TH / 2, 2);
    } else {
      EA.r3d.render(tctx, prims, { theta, tilt: mode === 'leaf' ? 0.15 : 0.3, scale, cx: TW / 2, cy, sway: 0, shade: { lo: 1, hi: 2, top: 3 } });
    }
    EA.r3d.quantize(tctx, TW, TH, null);
    const deg = String(Math.round(((theta * 180 / Math.PI) % 360 + 360) % 360)).padStart(3, '0');
    if (k === 1) EA.font.draw(tctx, (mode === 'leaf' ? 'LEAF' : 'PLANT') + ' ROT ' + deg, 6, TH - 9, 2);
    EA.scene.recolor(tctx, TW, TH);
  }

  let sinceRefresh = 0;
  function update(dt, t) {
    pump(); tick();
    drawTurntable(dt, t);
    if (EA.browse) EA.browse.update(dt);
    $('clk').textContent = EA.clock.stamp() + (EA.clock.peek ? '  [PEEK]' : '');
    // keep the life-cycle tab live once it has finished typing
    sinceRefresh += dt;
    if (sinceRefresh > 2 && EA.selected && tab === 'cycle' && !typing && !queue.length) {
      sinceRefresh = 0;
      if (bodyEl && bodyEl.isConnected) bodyEl.textContent = body(EA.selected);
    }
  }

  welcome();
  return { select, update, run, say, clear, ask, search, drawModel, list, welcome, refresh: () => EA.selected && show(EA.selected, false),
    text: () => EA.selected ? header(EA.selected) + '\n\n' + body(EA.selected) : '' };
})();
