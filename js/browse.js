// Browse: plants shown as a grid of small live turntables, in place of the garden.
// Opened by searching an illness (TREAT MALARIA, SEARCH COUGH), by [BROWSE USES], or by
// BROWSE <SECTION> (cooking, dyeing, pests...). Picking a turntable opens the plant's
// record in the terminal at its REMEDY or USES tab.
EA.browse = (function () {
  const $ = id => document.getElementById(id);
  const root = $('browse'), garden = $('garden'), plotBar = $('plots'), scenes = $('scenes');
  const PER = 18, CELL = 96;
  const R = EA.remedies;
  let view = null, stack = [], cells = [], acc = 0;

  // ---------- which plants ----------
  // One specimen per species, in bed order.
  function plants() {
    const seen = new Set();
    return EA.garden.visible().filter(p => !seen.has(p.spec.species) && seen.add(p.spec.species));
  }
  function items(o) {
    if (o.illnesses) {
      const score = p => R.of(p.spec.species).treats.filter(t => o.illnesses.includes(t)).length;
      return plants().filter(p => score(p)).sort((a, b) => score(b) - score(a) ||
        EA.species[a.spec.species].name.localeCompare(EA.species[b.spec.species].name));
    }
    if (o.section) return plants().filter(p => R.inSection(p.spec.species, o.section))
      .sort((a, b) => EA.species[a.spec.species].name.localeCompare(EA.species[b.spec.species].name));
    return [];
  }
  const count = o => items(o).length;

  // A short line under each turntable: how it is prepared, or what it is used for.
  function caption(p, o) {
    const id = p.spec.species;
    if (o.illnesses) {
      const r = R.of(id), x = r.preparation.find(q => q.for.some(f => o.illnesses.includes(f)));
      const how = x ? [x.part, x.method].filter(Boolean).join(' · ') : '';
      return how || r.treats.filter(t => o.illnesses.includes(t)).join(', ');
    }
    if (o.section === 'treatment') return R.of(id).treats.slice(0, 3).join(', ');
    const u = R.usesIn(id, o.section)[0];
    return u ? u[1] : '';
  }

  // The plant's stage today (a leafless tree in the dry season shows an empty pedestal).
  function stageOf(p) { try { return EA.lifecycle.state(p.spec, EA.clock.now()).label; } catch (e) { return ''; } }

  // ---------- views ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function show(v, push = true) {
    if (push && view) stack.push(view);
    view = v; cells = [];
    root.hidden = false; garden.hidden = true; plotBar.hidden = true; scenes.hidden = true;
    render();
    if (EA.selected) EA.panel.select(null); else describe();
  }
  function close() {
    view = null; stack = []; cells = [];
    root.hidden = true; garden.hidden = false; plotBar.hidden = false; scenes.hidden = false;
    root.textContent = '';
    if (EA.selected) EA.panel.select(EA.selected); else EA.panel.select(null);
  }
  function back() { if (stack.length) { view = stack.pop(); cells = []; render(); if (EA.selected) EA.panel.select(null); else describe(); } else close(); }

  function home() { show({ kind: 'home' }, !!view); }
  function illness(ill) { show({ kind: 'grid', illnesses: ill, page: 0, title: 'TREATS ' + ill.join(' / ') }); }
  function section(key) {
    const S = R.SECTIONS.find(x => x.key === key);
    show({ kind: 'grid', section: key, page: 0, title: S.title });
  }

  function head(title, sub) {
    return `<div class="bhead"><button type="button" data-act="back" title="Back">[&lt; BACK]</button>` +
      `<h2>${esc(title)}</h2><button type="button" data-act="close" title="Back to the garden">[GARDEN]</button></div>` +
      (sub ? `<p class="bsub">${esc(sub)}</p>` : '');
  }
  function render() {
    if (view.kind === 'home') {
      root.innerHTML = head('BROWSE BY USE', 'PICK A SECTION, OR TYPE AN ILLNESS IN THE TERMINAL (EG. MALARIA).') +
        '<div class="bsecs">' + R.SECTIONS.map(S => `<button type="button" data-sec="${S.key}"><b>${esc(S.title)}</b> <i>${count({ section: S.key })}</i><span>${esc(S.blurb)}</span></button>`).join('') + '</div>';
      return;
    }
    const all = items(view), pages = Math.max(1, Math.ceil(all.length / PER));
    view.page = Math.min(Math.max(0, view.page), pages - 1);
    const sub = view.illnesses
      ? `${all.length} PLANT${all.length === 1 ? '' : 'S'} IN THE ARCHIVE ARE USED FOR THIS. PICK ONE TO READ HOW IT IS PREPARED.`
      : view.section === 'treatment' ? `${all.length} PLANTS. PICK AN ILLNESS, OR A PLANT TO READ ITS REMEDIES.`
        : `${all.length} PLANTS. PICK ONE TO READ HOW IT IS USED.`;
    let html = head(view.title, sub);
    if (view.section === 'treatment') {
      html += '<div class="bills" role="group" aria-label="Illnesses">' + R.CONDITIONS.map(c => [c[0], count({ illnesses: [c[0]] })]).filter(x => x[1])
        .map(([n, k]) => `<button type="button" data-ill="${esc(n)}">[${esc(n)} ${k}]</button>`).join('') + '</div>';
    }
    const shown = all.slice(view.page * PER, view.page * PER + PER);
    html += '<div class="bgrid">' + shown.map((p, i) => {
      const sp = EA.species[p.spec.species], cap = caption(p, view), stage = stageOf(p);
      return `<button type="button" class="cell" data-i="${i}" aria-label="${esc(sp.name.toLowerCase())}, ${esc(stage.toLowerCase())}: ${esc(cap.toLowerCase())}. Open its record.">` +
        `<canvas width="${CELL}" height="${CELL}" aria-hidden="true"></canvas><em>${esc(stage)}</em><b>${esc(sp.name)}</b><span>${esc(cap)}</span></button>`;
    }).join('') + '</div>';
    if (!all.length) html += '<p class="bsub">NO PLANTS IN THE GARDEN YET.</p>';
    if (pages > 1) html += `<div class="bpage"><button type="button" data-page="-1" title="Previous page">[&lt;]</button> PAGE ${view.page + 1}/${pages} <button type="button" data-page="1" title="Next page">[&gt;]</button></div>`;
    root.innerHTML = html;
    cells = [...root.querySelectorAll('.cell')].map((el, i) => {
      const c = el.querySelector('canvas');
      return { el, p: shown[i], ctx: c.getContext('2d', { willReadFrequently: true }), theta: 0.6 + i * 0.5, prims: null, key: '' };
    });
    mark(EA.selected);
  }

  // The terminal lists the same plants, for keyboards and screen readers.
  function describe() {
    if (!view) return;
    EA.panel.clear();
    if (view.kind === 'home') {
      EA.panel.say('BROWSE BY USE', 'hd');
      EA.panel.say(R.SECTIONS.map(S => `  ${S.key.toUpperCase().padEnd(12)} ${S.title} (${count({ section: S.key })})`).join('\n') + '\nCLICK A SECTION, OR TYPE BROWSE <NAME> OR TREAT <ILLNESS>.');
      return;
    }
    const all = items(view);
    EA.panel.say(view.title + ` :: ${all.length} PLANTS`, 'hd');
    if (all.length) EA.panel.say(EA.panel.list(false, all) + '\nCLICK A TURNTABLE, OR TYPE OPEN <#>. ESC GOES BACK.');
    if (view.illnesses) EA.panel.say('-- RECORDED FOR EDUCATION ONLY. NOT MEDICAL ADVICE. --');
  }

  function mark(p) {
    for (const c of cells) { const on = !!p && c.p.spec.species === p.spec.species; c.el.classList.toggle('on', on); c.el.setAttribute('aria-pressed', on); }
  }

  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.act === 'back') return back();
    if (b.dataset.act === 'close') return close();
    if (b.dataset.sec) return section(b.dataset.sec);
    if (b.dataset.ill) return illness([b.dataset.ill]);
    if (b.dataset.page) { view.page += +b.dataset.page; cells = []; render(); return; }
    if (b.dataset.i != null) {
      const c = cells[+b.dataset.i];
      const medical = view.illnesses || view.section === 'treatment';
      EA.panel.select(c.p, { tab: medical ? 'remedy' : 'uses', illnesses: view.illnesses, section: view.section });
    }
  });

  // ---------- live turntables ----------
  function update(dt) {
    if (!view || !cells.length) return;
    acc += dt;
    if (acc < 1 / 20) return; // 20 frames a second is plenty for small turntables
    const step = acc; acc = 0;
    const pal = EA.config.PAL_HEX, calm = EA.access && EA.access.calm;
    for (const c of cells) {
      if (!calm || !c.drawn) c.theta += step * 0.7;
      else continue; // reduced motion: draw once, then hold still
      const ctx = c.ctx;
      ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, CELL, CELL);
      try {
        EA.panel.drawModel(ctx, CELL, CELL, c.p, c.theta, 'plant', st => {
          const key = st.id + ':' + Math.round(st.g * 20);
          if (key !== c.key) { c.key = key; c.prims = EA.model.plant(c.p.spec, st); }
          return c.prims;
        });
      } catch (e) { // one plant that cannot be drawn must not stop the others
        ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, CELL, CELL);
        EA.font.draw(ctx, 'NO MODEL', CELL / 2 - 15, CELL / 2, 2);
        EA.scene.recolor(ctx, CELL, CELL);
      }
      c.drawn = true;
    }
  }


  return { home, illness, section, close, back, update, describe, mark, count, items,
    get open() { return !!view; } };
})();
