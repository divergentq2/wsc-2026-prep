/* Practice workspaces: question bank, Scholar's Challenge simulation, Scholar's Bowl simulation. */
(function () {
  'use strict';
  const A = window.APP, WSC = window.WSC, { h, $, $$, pct, clock, shuffle, ago } = A;
  const L = 'ABCDE';
  const accClass = (p) => p >= 75 ? 'good' : p >= 50 ? 'mid' : 'low';
  const secOf = (q) => A.sec(q.sec);
  const qMeta = (q) => h('div', { class: 'q-tags' }, h('span', { class: 'tag' }, A.TYPES[q.type]), h('span', { class: 'tag d' + q.diff }, A.DIFF[q.diff]), q.bowl ? h('span', { class: 'tag' }, 'Bowl style') : null);
  const afterInfo = (q) => h('div', { class: 'q-after' },
    h('div', { class: 'q-explain', html: q.ex }),
    h('div', { class: 'q-from' }, h('span', { class: 'sub' }, 'From'), h('a', { href: '#learn-' + q.topic }, 'Section ' + secOf(q).num + ' · ' + A.topic(q.topic).title),
      (q.links || []).length ? [h('span', { class: 'sub' }, 'also draws on'), q.links.map(id => h('a', { href: '#learn-' + id }, A.topic(id).title))] : null));
  function markBtn(q) {
    const b = h('button', { class: 'link', type: 'button' }); const paint = () => { b.textContent = A.S.qb[q.id] ? 'Marked ✓' : 'Mark this question'; };
    b.onclick = () => { A.toggleQMark(q.id); paint(); }; paint(); return b;
  }

  /* One question with immediate feedback. Used in units and in bank sessions. */
  A.questionCard = function (q, opts) {
    opts = opts || {}; let done = false;
    const after = h('div', { hidden: true });
    const buttons = q.o.map((text, i) => h('button', { class: 'opt', type: 'button', 'data-i': i, onclick: () => answer(i) }, h('span', { class: 'opt-l' }, L[i]), h('span', { class: 'opt-t', html: text })));
    const card = h('div', { class: 'qcard' + (opts.compact ? ' compact' : '') }, opts.number ? h('div', { class: 'q-num' }, opts.number) : null, qMeta(q), h('div', { class: 'q-stem', html: q.q }), h('div', { class: 'opts' }, buttons), after);
    function answer(i) {
      if (done) return; done = true; const ok = i === q.a;
      buttons.forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
      after.hidden = false; after.append(h('div', { class: 'verdict ' + (ok ? 'ok' : 'no') }, ok ? 'Correct.' : 'Not this time. The answer is ' + L[q.a] + '.'), afterInfo(q), h('div', { class: 'q-actions' }, markBtn(q)));
      A.recordAnswer(q.id, ok); opts.onAnswer && opts.onAnswer(ok, i);
    }
    card.answer = answer; card.isDone = () => done;
    return card;
  };

  /* ---------- Question bank ---------- */
  function bankFilter() { return A.live.bank || (A.live.bank = { secs: {}, types: {}, diffs: {}, status: 'all', n: 20 }); }
  function matching(F) {
    const secOn = Object.keys(F.secs).filter(k => F.secs[k]), typeOn = Object.keys(F.types).filter(k => F.types[k]), diffOn = Object.keys(F.diffs).filter(k => F.diffs[k]);
    return WSC.questions.filter(q => {
      if (secOn.length && !secOn.includes(q.sec)) return false; if (typeOn.length && !typeOn.includes(q.type)) return false; if (diffOn.length && !diffOn.includes(String(q.diff))) return false;
      const st = A.qStat(q.id);
      if (F.status === 'unseen') return !st.seen; if (F.status === 'wrong') return st.seen && !st.lastOk; if (F.status === 'marked') return !!A.S.qb[q.id];
      return true;
    });
  }
  /* least-practised first, shuffled within each level */
  const pickFresh = (qs, n) => shuffle(qs).sort((a, b) => A.qStat(a.id).seen - A.qStat(b.id).seen).slice(0, n);

  A.route('bank', function (view, arg) {
    if (arg === 'run') return runBank(view);
    const F = bankFilter();
    view.append(A.pageHead('Question bank', WSC.questions.length + ' questions on the 2026 outline', 'Every question has five options, an explanation, and a link back to the unit that teaches it. Filter to what you need, or leave everything open for a mixed set. Questions you have seen least come first.'));
    const count = h('strong'); const startBtn = h('button', { class: 'btn primary', type: 'button', onclick: () => { const qs = matching(F); if (!qs.length) return; A.live.pendingQuiz = { ids: pickFresh(qs, F.n === 'all' ? qs.length : F.n).map(q => q.id), label: describe(F) }; A.go('bank-run'); } }, 'Start');
    const toggle = (obj, key, label, title) => { const b = h('button', { class: 'pick' + (obj[key] ? ' on' : ''), type: 'button', title: title || null, 'aria-pressed': obj[key] ? 'true' : 'false', onclick: () => { obj[key] = !obj[key]; b.classList.toggle('on', obj[key]); b.setAttribute('aria-pressed', obj[key] ? 'true' : 'false'); upd(); } }, label); return b; };
    const radio = (key, value, label) => { const b = h('button', { class: 'pick' + (F[key] === value ? ' on' : ''), type: 'button', 'data-k': key, onclick: () => { F[key] = value; $$('[data-k="' + key + '"]', view).forEach(x => x.classList.remove('on')); b.classList.add('on'); upd(); } }, label); return b; };
    const upd = () => { const n = matching(F).length; count.textContent = n + (n === 1 ? ' question matches' : ' questions match'); startBtn.disabled = !n; };
    view.append(h('section', { class: 'panel' },
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Sections'), h('div', { class: 'picks' }, WSC.sections.map(s => toggle(F.secs, s.id, String(s.num), s.title)))),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Kind'), h('div', { class: 'picks' }, Object.keys(A.TYPES).map(k => toggle(F.types, k, A.TYPES[k])))),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Difficulty'), h('div', { class: 'picks' }, [1, 2, 3].map(k => toggle(F.diffs, String(k), A.DIFF[k])))),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Show'), h('div', { class: 'picks' }, radio('status', 'all', 'Everything'), radio('status', 'unseen', 'Not yet attempted'), radio('status', 'wrong', 'Last answered wrongly'), radio('status', 'marked', 'Marked'))),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Length'), h('div', { class: 'picks' }, radio('n', 10, '10'), radio('n', 20, '20'), radio('n', 40, '40'), radio('n', 'all', 'All that match'))),
      h('div', { class: 'filter-go' }, count, startBtn),
      h('p', { class: 'hint fine' }, 'Leave a row with nothing selected to include all of it.')));
    upd();
    const tb = h('tbody');
    WSC.sections.forEach(sec => { const qs = WSC.questions.filter(q => q.sec === sec.id); let seen = 0, right = 0, uniq = 0; qs.forEach(q => { const r = A.S.q[q.id]; if (r) { seen += r[0]; right += r[1]; uniq++; } });
      tb.append(h('tr', null, h('td', null, A.shield(sec.num), ' ', sec.title), h('td', { class: 'num' }, qs.length), h('td', { class: 'num' }, uniq), h('td', { class: 'num ' + (seen ? accClass(pct(right, seen)) : '') }, seen ? pct(right, seen) + '%' : 'n/a'), h('td', { class: 'row-actions' }, h('button', { class: 'btn small', type: 'button', onclick: () => { A.live.pendingQuiz = { ids: pickFresh(qs, 15).map(q => q.id), label: 'Section ' + sec.num }; A.go('bank-run'); } }, 'Practise 15')))); });
    view.append(h('section', { class: 'panel' }, h('h2', null, 'Coverage by section'), h('div', { class: 'tbl-wrap' }, h('table', { class: 'tbl' }, h('thead', null, h('tr', null, h('th', null, 'Section'), h('th', { class: 'num' }, 'Questions'), h('th', { class: 'num' }, 'Attempted'), h('th', { class: 'num' }, 'Correct'), h('th', null, ''))), tb))));
  }, { title: 'Question bank' });
  function describe(F) { const secs = Object.keys(F.secs).filter(k => F.secs[k]).map(k => A.sec(k).num); return (secs.length ? 'Sections ' + secs.join(', ') : 'Mixed') + (F.status !== 'all' ? ' · ' + { unseen: 'new', wrong: 'mistakes', marked: 'marked' }[F.status] : ''); }

  function runBank(view) {
    if (A.live.pendingQuiz) { const p = A.live.pendingQuiz; A.live.pendingQuiz = null; A.live.quiz = { ids: p.ids.filter(id => A.q(id)), label: p.label, i: 0, res: [] }; }
    const Z = A.live.quiz; if (!Z || !Z.ids.length) { A.go('bank'); return; }
    $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.key === 'bank'));
    if (Z.i >= Z.ids.length) return bankSummary(view, Z);
    const q = A.q(Z.ids[Z.i]); const nextBtn = h('button', { class: 'btn primary', type: 'button', disabled: true }, Z.i + 1 === Z.ids.length ? 'See results' : 'Next question');
    const right = Z.res.filter(r => r.ok).length;
    const card = A.questionCard(q, { onAnswer: (ok) => { Z.res.push({ id: q.id, ok }); nextBtn.disabled = false; nextBtn.focus(); } });
    nextBtn.onclick = () => { Z.i++; A.render(); };
    view.append(h('div', { class: 'run' },
      h('div', { class: 'run-head' }, h('div', null, h('div', { class: 'kicker' }, Z.label || 'Practice'), h('strong', null, 'Question ' + (Z.i + 1) + ' of ' + Z.ids.length)), h('div', { class: 'run-score' }, right + ' correct so far'), h('button', { class: 'btn ghost small', type: 'button', onclick: () => { Z.ids = Z.ids.slice(0, Z.res.length); Z.i = Z.ids.length; Z.ids.length ? A.render() : A.go('bank'); } }, 'End session')),
      h('div', { class: 'meter thin' }, h('i', { style: 'width:' + pct(Z.i, Z.ids.length) + '%' })), card, h('div', { class: 'run-foot' }, h('span', { class: 'hint' }, 'Keys A to E answer, Enter moves on.'), nextBtn)));
    const onKey = (e) => { if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; const k = e.key.toUpperCase(); const i = L.indexOf(k); if (i >= 0 && k.length === 1 && !card.isDone()) card.answer(i); else if (e.key === 'Enter' && card.isDone() && document.activeElement.tagName !== 'BUTTON') nextBtn.click(); };
    document.addEventListener('keydown', onKey); A.onLeave(() => document.removeEventListener('keydown', onKey));
  }
  function bankSummary(view, Z) {
    const n = Z.res.length, right = Z.res.filter(r => r.ok).length; const wrong = Z.res.filter(r => !r.ok).map(r => A.q(r.id));
    if (!Z.saved && n) { Z.saved = true; A.addSession({ k: 'bank', n, right, label: Z.label }); }
    view.append(A.pageHead(Z.label || 'Practice', right + ' of ' + n + ' correct', n ? pct(right, n) + '%. ' + (wrong.length ? 'The ones you missed are listed below and have been added to your mistake list.' : 'A clean set.') : ''));
    const byType = {}; Z.res.forEach(r => { const q = A.q(r.id); const o = byType[q.type] || (byType[q.type] = [0, 0]); o[0]++; if (r.ok) o[1]++; });
    view.append(h('section', { class: 'panel' }, h('div', { class: 'perf' }, Object.keys(byType).map(k => h('div', { class: 'perf-row' }, h('span', { class: 'perf-l' }, A.TYPES[k]), h('div', { class: 'meter ' + accClass(pct(byType[k][1], byType[k][0])) }, h('i', { style: 'width:' + pct(byType[k][1], byType[k][0]) + '%' })), h('span', { class: 'perf-v' }, byType[k][1] + ' / ' + byType[k][0])))),
      h('div', { class: 'btn-row' }, wrong.length ? h('button', { class: 'btn primary', type: 'button', onclick: () => { A.live.pendingQuiz = { ids: wrong.map(q => q.id), label: 'Second attempt' }; A.render(); } }, 'Retry the ' + wrong.length + ' I missed') : null, h('a', { class: 'btn', href: '#bank' }, 'New session'), h('a', { class: 'btn ghost', href: '#dashboard' }, 'Dashboard'))));
    if (wrong.length) view.append(h('section', { class: 'panel' }, h('h2', null, 'Missed'), h('ul', { class: 'q-list' }, wrong.map(q => h('li', null, h('span', { class: 'q-text', html: q.q }), h('span', { class: 'q-ans' }, 'Answer: ', h('span', { html: q.o[q.a] })), h('span', { class: 'q-meta' }, h('a', { href: '#learn-' + q.topic }, 'Re-read: ' + A.topic(q.topic).title)))))));
  }

  /* ---------- Scholar's Challenge ---------- */
  const formatBox = (official, ours) => h('section', { class: 'panel two format' },
    h('div', null, h('h2', null, 'What the official pages say'), h('ul', null, official.map(x => h('li', null, x))), h('p', { class: 'hint fine' }, 'Source: scholarscup.org/events and /faq, read on 4 December 2026.')),
    h('div', null, h('h2', null, 'This platform\'s practice settings'), h('ul', null, ours.map(x => h('li', null, x))), h('p', { class: 'hint fine' }, 'These are simulations written for practice. They are not official World Scholar\'s Cup papers.')));

  A.route('challenge', function (view) {
    const C = A.live.ch;
    if (C && C.phase === 'run') return runChallenge(view, C);
    if (C && C.phase === 'done') return challengeResults(view, C);
    const F = A.live.chSetup || (A.live.chSetup = { n: 60, secs: {} });
    view.append(A.pageHead("Scholar's Challenge", 'The individual multiple-choice paper', 'Sit a timed paper on the whole outline or on chosen sections. You may mark more than one answer to a question, as in the real event, and you see nothing until you hand in.'));
    view.append(formatBox(
      ['It is multiple choice, taken individually.', 'You can mark more than one answer per question. The fewer you mark, the more points you can earn if you are right.', 'It covers six subjects, and medals are awarded in each.', 'The number of questions and the time limit are not stated on those pages.'],
      ['Five options per question, and one is correct.', 'Marking n options that include the right one earns 1/n of a point. Marking none, or only wrong ones, earns nothing.', 'Thirty seconds per question: 120 questions in 60 minutes is the length participants widely report.', 'Questions run in outline order, and from easier to harder inside each section.']));
    const picks = h('div', { class: 'picks' }, [[30, '30 questions · 15 min'], [60, '60 questions · 30 min'], [120, '120 questions · 60 min']].map(([n, label]) => { const b = h('button', { class: 'pick' + (F.n === n ? ' on' : ''), type: 'button', onclick: () => { F.n = n; $$('.pick', picks).forEach(x => x.classList.remove('on')); b.classList.add('on'); } }, label); return b; }));
    const secPicks = h('div', { class: 'picks' }, WSC.sections.map(s => { const b = h('button', { class: 'pick' + (F.secs[s.id] ? ' on' : ''), type: 'button', title: s.title, onclick: () => { F.secs[s.id] = !F.secs[s.id]; b.classList.toggle('on', F.secs[s.id]); } }, String(s.num)); return b; }));
    view.append(h('section', { class: 'panel' }, h('h2', null, 'Set up a paper'),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Length'), picks),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Sections'), secPicks),
      h('p', { class: 'hint fine' }, 'Select no section to draw from the whole outline. Questions you have seen least are chosen first.'),
      h('div', { class: 'filter-go' }, h('span'), h('button', { class: 'btn primary', type: 'button', onclick: () => startChallenge(F) }, 'Start the clock'))));
    const past = A.S.sessions.filter(x => x.k === 'challenge').slice(-10).reverse();
    if (past.length) view.append(h('section', { class: 'panel' }, h('h2', null, 'Your papers'), h('div', { class: 'tbl-wrap' }, h('table', { class: 'tbl' }, h('thead', null, h('tr', null, h('th', null, 'When'), h('th', { class: 'num' }, 'Score'), h('th', { class: 'num' }, 'Per cent'), h('th', { class: 'num' }, 'Sole correct'), h('th', { class: 'num' }, 'Hedged'), h('th', { class: 'num' }, 'Time used'))), h('tbody', null, past.map(x => h('tr', null, h('td', null, ago(x.ts)), h('td', { class: 'num' }, x.score.toFixed(1) + ' / ' + x.n), h('td', { class: 'num ' + accClass(pct(x.score, x.n)) }, pct(x.score, x.n) + '%'), h('td', { class: 'num' }, x.right), h('td', { class: 'num' }, x.hedged || 0), h('td', { class: 'num' }, clock(x.used || 0)))))))));
    view.append(h('section', { class: 'panel' }, h('h2', null, 'Strategy guides'), A.guideList('challenge')));
  }, { title: "Scholar's Challenge" });

  function startChallenge(F) {
    const secOn = Object.keys(F.secs).filter(k => F.secs[k]); let pool = WSC.questions.filter(q => !secOn.length || secOn.includes(q.sec));
    if (!pool.length) { A.toast('No questions in those sections yet.'); return; }
    const n = Math.min(F.n, pool.length);
    // spread across sections in proportion, favouring unseen questions
    const bySec = {}; pool.forEach(q => (bySec[q.sec] = bySec[q.sec] || []).push(q)); const keys = Object.keys(bySec); let chosen = [];
    keys.forEach(k => { const share = Math.max(1, Math.round(n * bySec[k].length / pool.length)); chosen = chosen.concat(pickFresh(bySec[k], share)); });
    chosen = shuffle(chosen).slice(0, n); if (chosen.length < n) { const have = new Set(chosen.map(q => q.id)); chosen = chosen.concat(pickFresh(pool.filter(q => !have.has(q.id)), n - chosen.length)); }
    const order = WSC.sections.map(s => s.id); chosen.sort((a, b) => order.indexOf(a.sec) - order.indexOf(b.sec) || a.diff - b.diff);
    A.live.ch = { phase: 'run', ids: chosen.map(q => q.id), marks: {}, flags: {}, i: 0, total: n * 30, end: Date.now() + n * 30000, started: Date.now() };
    A.render();
  }
  function runChallenge(view, C) {
    const q = A.q(C.ids[C.i]); const marks = C.marks[q.id] || (C.marks[q.id] = []);
    const face = h('span', { class: 'timer-face' }); const answeredEl = h('span');
    const tick = () => { const left = (C.end - Date.now()) / 1000; face.textContent = clock(left); face.parentNode && face.parentNode.classList.toggle('warn', left < 120); if (left <= 0) { finishChallenge(C); } };
    const iv = setInterval(tick, 500); A.onLeave(() => clearInterval(iv));
    const answered = () => C.ids.filter(id => (C.marks[id] || []).length).length;
    const grid = h('div', { class: 'navgrid' }, C.ids.map((id, j) => h('button', { type: 'button', class: 'ng' + (j === C.i ? ' cur' : '') + ((C.marks[id] || []).length ? ' ans' : '') + (C.flags[id] ? ' flag' : ''), onclick: () => { C.i = j; A.keepScroll = true; A.render(); } }, j + 1)));
    const opts = q.o.map((text, i) => { const b = h('button', { class: 'opt multi' + (marks.includes(i) ? ' on' : ''), type: 'button', 'aria-pressed': marks.includes(i) ? 'true' : 'false', onclick: () => toggle(i) }, h('span', { class: 'opt-l' }, L[i]), h('span', { class: 'opt-t', html: text })); return b; });
    const worth = h('span', { class: 'hint' });
    const paint = () => { opts.forEach((b, i) => { b.classList.toggle('on', marks.includes(i)); b.setAttribute('aria-pressed', marks.includes(i) ? 'true' : 'false'); }); worth.textContent = marks.length === 0 ? 'Nothing marked.' : marks.length === 1 ? 'One answer marked: worth a full point if right.' : marks.length + ' answers marked: worth 1/' + marks.length + ' of a point if one is right.'; answeredEl.textContent = answered() + ' of ' + C.ids.length + ' answered'; const g = grid.children[C.i]; g.classList.toggle('ans', marks.length > 0); };
    function toggle(i) { const k = marks.indexOf(i); if (k >= 0) marks.splice(k, 1); else marks.push(i); paint(); }
    const flagBtn = h('button', { class: 'btn ghost small' + (C.flags[q.id] ? ' amber' : ''), type: 'button', onclick: () => { C.flags[q.id] = !C.flags[q.id]; flagBtn.classList.toggle('amber', !!C.flags[q.id]); flagBtn.textContent = C.flags[q.id] ? 'Flagged ✓' : 'Flag to revisit'; grid.children[C.i].classList.toggle('flag', !!C.flags[q.id]); } }, C.flags[q.id] ? 'Flagged ✓' : 'Flag to revisit');
    const submit = h('button', { class: 'btn', type: 'button' }, 'Hand in'); let armed = false;
    submit.onclick = () => { if (!armed && answered() < C.ids.length) { armed = true; submit.textContent = 'Hand in with ' + (C.ids.length - answered()) + ' blank?'; submit.classList.add('danger'); setTimeout(() => { armed = false; submit.textContent = 'Hand in'; submit.classList.remove('danger'); }, 4000); return; } finishChallenge(C); };
    view.append(h('div', { class: 'run exam' },
      h('div', { class: 'run-head sticky' }, h('div', { class: 'timer inline' }, h('span', { class: 'timer-label' }, 'Time left'), face), answeredEl, submit),
      h('div', { class: 'qcard' }, h('div', { class: 'q-num' }, 'Question ' + (C.i + 1) + ' of ' + C.ids.length + ' · Section ' + secOf(q).num), h('div', { class: 'q-stem', html: q.q }), h('div', { class: 'opts' }, opts), h('div', { class: 'q-actions' }, worth, flagBtn)),
      h('div', { class: 'run-foot' }, h('button', { class: 'btn', type: 'button', disabled: C.i === 0, onclick: () => { C.i--; A.render(); } }, 'Previous'), h('button', { class: 'btn primary', type: 'button', disabled: C.i === C.ids.length - 1, onclick: () => { C.i++; A.render(); } }, 'Next')),
      h('details', { class: 'navwrap', open: true }, h('summary', null, 'All questions'), grid, h('p', { class: 'hint fine' }, 'Filled: answered. Amber corner: flagged.'))));
    paint(); tick();
    const onKey = (e) => { if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; const k = e.key.toUpperCase(); const i = L.indexOf(k); if (i >= 0 && k.length === 1) toggle(i); else if (e.key === 'ArrowRight' && C.i < C.ids.length - 1) { C.i++; A.render(); } else if (e.key === 'ArrowLeft' && C.i > 0) { C.i--; A.render(); } };
    document.addEventListener('keydown', onKey); A.onLeave(() => document.removeEventListener('keydown', onKey));
  }
  function finishChallenge(C) {
    if (C.phase !== 'run') return; C.phase = 'done'; C.used = Math.min(C.total, (Date.now() - C.started) / 1000);
    let score = 0, sole = 0, hedged = 0, wrong = 0, blank = 0;
    C.rows = C.ids.map(id => { const q = A.q(id); const m = C.marks[id] || []; let pts = 0, kind = 'blank';
      if (!m.length) blank++; else if (m.includes(q.a)) { pts = 1 / m.length; if (m.length === 1) { sole++; kind = 'sole'; } else { hedged++; kind = 'hedged'; } } else { wrong++; kind = 'wrong'; }
      if (m.length) A.recordAnswer(id, kind === 'sole'); score += pts; return { id, m, pts, kind }; });
    Object.assign(C, { score, sole, hedged, wrong, blank });
    A.addSession({ k: 'challenge', n: C.ids.length, score, right: sole, hedged, used: Math.round(C.used) });
    if (location.hash === '#challenge') A.render(); else A.toast('Time is up. Your Challenge paper has been handed in.');
  }
  function challengeResults(view, C) {
    const n = C.ids.length; const F = C.view || (C.view = { only: 'lost' });
    view.append(A.pageHead("Scholar's Challenge", C.score.toFixed(2) + ' points out of ' + n, pct(C.score, n) + '% in ' + clock(C.used) + ' of ' + clock(C.total) + '. ' + C.sole + ' answered with one correct mark, ' + C.hedged + ' hedged correctly, ' + C.wrong + ' wrong, ' + C.blank + ' blank.'));
    const bySec = {}; C.rows.forEach(r => { const q = A.q(r.id); const o = bySec[q.sec] || (bySec[q.sec] = { n: 0, pts: 0 }); o.n++; o.pts += r.pts; });
    const byType = {}; C.rows.forEach(r => { const q = A.q(r.id); const o = byType[q.type] || (byType[q.type] = { n: 0, pts: 0 }); o.n++; o.pts += r.pts; });
    const perfRow = (label, o) => h('div', { class: 'perf-row' }, h('span', { class: 'perf-l' }, label), h('div', { class: 'meter ' + accClass(pct(o.pts, o.n)) }, h('i', { style: 'width:' + pct(o.pts, o.n) + '%' })), h('span', { class: 'perf-v' }, o.pts.toFixed(1) + ' / ' + o.n));
    view.append(h('section', { class: 'panel two' }, h('div', null, h('h2', null, 'By section'), h('div', { class: 'perf' }, WSC.sections.filter(s => bySec[s.id]).map(s => perfRow(s.num + '. ' + s.title, bySec[s.id])))), h('div', null, h('h2', null, 'By kind of question'), h('div', { class: 'perf' }, Object.keys(byType).map(k => perfRow(A.TYPES[k], byType[k]))),
      C.hedged ? h('p', { class: 'hint' }, 'You hedged ' + C.hedged + ' questions and kept ' + C.rows.filter(r => r.kind === 'hedged').reduce((s, r) => s + r.pts, 0).toFixed(1) + ' points from them. If you could have ruled out one more option each time, mark fewer.') : null,
      h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => { A.live.ch = null; A.render(); } }, 'Set up another paper')))));
    const host = h('div');
    const lost = C.rows.filter(r => r.kind !== 'sole');
    view.append(h('section', { class: 'panel' }, h('h2', null, 'Review'), A.tabs([['lost', 'Where I lost marks', lost.length], ['all', 'Every question', n]], F.only, (k) => { F.only = k; A.keepScroll = true; A.render(); }), host));
    (F.only === 'lost' ? lost : C.rows).forEach(r => { const q = A.q(r.id); const num = C.ids.indexOf(r.id) + 1;
      host.append(h('div', { class: 'qcard review' }, h('div', { class: 'q-num' }, 'Question ' + num + ' · ', h('span', { class: 'verdict-in ' + r.kind }, { sole: 'full point', hedged: r.pts.toFixed(2) + ' point, hedged', wrong: 'no points', blank: 'left blank' }[r.kind])), h('div', { class: 'q-stem', html: q.q }),
        h('div', { class: 'opts' }, q.o.map((text, i) => h('div', { class: 'opt static' + (i === q.a ? ' right' : r.m.includes(i) ? ' wrong' : '') }, h('span', { class: 'opt-l' }, L[i]), h('span', { class: 'opt-t', html: text }), r.m.includes(i) ? h('span', { class: 'opt-you' }, 'your mark') : null))), afterInfo(q))); });
    if (F.only === 'lost' && !lost.length) host.append(h('div', { class: 'empty' }, h('p', null, 'Full marks on every question.')));
  }

  /* ---------- Scholar's Bowl ---------- */
  A.route('bowl', function (view) {
    const B = A.live.bowl;
    if (B && B.phase === 'run') return runBowl(view, B);
    if (B && B.phase === 'done') return bowlResults(view, B);
    const F = A.live.bowlSetup || (A.live.bowlSetup = { teams: ['My team'], n: 12, secs: 45 });
    view.append(A.pageHead("Scholar's Bowl", 'The team round, on one screen', 'Analytic questions that join two or more parts of the outline. Talk it through, commit before the clock runs out, then see why each wrong answer was tempting. Play alone, with your team as one side, or with up to four teams sharing the screen.'));
    view.append(formatBox(
      ['Each team answers with a clicker, working together.', 'Questions are analytic and include multimedia challenges.', 'You click your answer before time runs out.', 'It is not only the first team to answer correctly that scores.', 'Numbers of questions, point values and time limits are not stated on those pages.'],
      ['Three rounds; a correct answer is worth 1, 2, then 3 points as the rounds go on.', 'A fixed time per question, which you choose below.', 'Text questions only: the real event also uses images, audio and video.', 'Teams sharing one screen can see each other\'s picks, so take turns to choose or call answers aloud at the lock.']));
    const teamsHost = h('div', { class: 'teams-setup' });
    const paintTeams = () => { teamsHost.innerHTML = ''; F.teams.forEach((name, i) => teamsHost.append(h('div', { class: 'team-in' }, h('label', { class: 'sr', for: 'team' + i }, 'Team ' + (i + 1) + ' name'), h('input', { id: 'team' + i, type: 'text', maxlength: '24', value: name, oninput: (e) => { F.teams[i] = e.target.value; } }), F.teams.length > 1 ? h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Remove team', onclick: () => { F.teams.splice(i, 1); paintTeams(); } }, '×') : null)));
      if (F.teams.length < 4) teamsHost.append(h('button', { class: 'btn ghost small', type: 'button', onclick: () => { F.teams.push('Team ' + (F.teams.length + 1)); paintTeams(); } }, 'Add a team')); };
    paintTeams();
    const group = (key, items) => { const g = h('div', { class: 'picks' }); items.forEach(([v, label]) => { const b = h('button', { class: 'pick' + (F[key] === v ? ' on' : ''), type: 'button', onclick: () => { F[key] = v; $$('.pick', g).forEach(x => x.classList.remove('on')); b.classList.add('on'); } }, label); g.append(b); }); return g; };
    view.append(h('section', { class: 'panel' }, h('h2', null, 'Set up a match'),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Teams'), teamsHost),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Questions'), group('n', [[9, '9'], [12, '12'], [18, '18'], [24, '24']])),
      h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Time each'), group('secs', [[30, '30 s'], [45, '45 s'], [60, '60 s'], [90, '90 s']])),
      h('div', { class: 'filter-go' }, h('span', { class: 'hint' }, WSC.questions.filter(q => q.bowl).length + ' Bowl-style questions in the bank.'), h('button', { class: 'btn primary', type: 'button', onclick: () => startBowl(F) }, 'Start the match'))));
    view.append(h('section', { class: 'panel' }, h('h2', null, 'Strategy guides'), A.guideList('bowl')));
  }, { title: "Scholar's Bowl" });

  function startBowl(F) {
    let pool = WSC.questions.filter(q => q.bowl); if (pool.length < F.n) pool = pool.concat(WSC.questions.filter(q => !q.bowl && (q.type === 'connect' || q.type === 'interpret')));
    if (!pool.length) { A.toast('No Bowl questions are loaded yet.'); return; }
    const chosen = pickFresh(pool, F.n).sort((a, b) => a.diff - b.diff);
    const teams = F.teams.map((t, i) => (t || '').trim() || 'Team ' + (i + 1));
    A.live.bowl = { phase: 'run', ids: chosen.map(q => q.id), i: 0, teams, score: teams.map(() => 0), log: [], secs: F.secs, picks: null, locked: false };
    A.render();
  }
  const TIPS = ['Before you lock: can someone say why each of the other four is wrong?', 'Who disagrees? Hear the minority answer for ten seconds before you commit.', 'Which two parts of the outline is this question joining?', 'If you are split, go with the option nobody can rule out.', 'Read the last line of the question again. What exactly is it asking for?'];
  function runBowl(view, B) {
    const q = A.q(B.ids[B.i]); const n = B.ids.length; const round = Math.min(3, Math.floor(B.i / Math.ceil(n / 3)) + 1); const worth = round;
    if (!B.picks) { B.picks = B.teams.map(() => null); B.locked = false; B.end = Date.now() + B.secs * 1000; }
    const face = h('span', { class: 'timer-face' }); const timerEl = h('div', { class: 'timer inline' }, h('span', { class: 'timer-label' }, 'Lock in'), face);
    const after = h('div'); const lockBtn = h('button', { class: 'btn primary', type: 'button' }, 'Lock answers');
    const rows = B.teams.map((name, ti) => { const btns = L.split('').map((l, i) => h('button', { class: 'tpick' + (B.picks[ti] === i ? ' on' : ''), type: 'button', 'aria-label': name + ' answers ' + l, onclick: () => { if (B.locked) return; B.picks[ti] = i; btns.forEach((b, j) => b.classList.toggle('on', j === i)); } }, l)); return { el: h('div', { class: 'team-row' }, h('span', { class: 'team-name' }, name), h('span', { class: 'team-picks' }, btns), h('span', { class: 'team-score' }, B.score[ti] + ' pts')), btns }; });
    const optEls = q.o.map((text, i) => h('div', { class: 'opt static' }, h('span', { class: 'opt-l' }, L[i]), h('span', { class: 'opt-t', html: text })));
    const lock = () => { if (B.locked) return; B.locked = true; clearInterval(iv); const res = B.picks.map(p => p === q.a); res.forEach((ok, ti) => { if (ok) B.score[ti] += worth; });
      B.log.push({ id: q.id, picks: B.picks.slice(), worth }); if (B.teams.length === 1 && B.picks[0] != null) A.recordAnswer(q.id, res[0]); reveal(); };
    const reveal = () => { const last = B.log[B.log.length - 1]; optEls.forEach((el, i) => el.classList.toggle('right', i === q.a)); timerEl.hidden = true; lockBtn.hidden = true;
      rows.forEach((r, ti) => { r.btns.forEach((b, j) => { b.disabled = true; if (j === last.picks[ti]) b.classList.add(j === q.a ? 'right' : 'wrong'); }); r.el.lastChild.textContent = B.score[ti] + ' pts'; r.el.classList.add(last.picks[ti] === q.a ? 'ok' : 'no'); });
      after.append(h('div', { class: 'verdict ok' }, 'Answer: ' + L[q.a] + '.'), afterInfo(q), h('div', { class: 'run-foot' }, h('span'), h('button', { class: 'btn primary', type: 'button', onclick: () => { B.i++; B.picks = null; if (B.i >= n) finishBowl(B); A.render(); } }, B.i + 1 === n ? 'Final scores' : 'Next question'))); };
    lockBtn.onclick = lock;
    const tick = () => { const left = (B.end - Date.now()) / 1000; face.textContent = clock(left); timerEl.classList.toggle('warn', left <= 10); if (left <= 0) lock(); };
    const iv = setInterval(tick, 250); A.onLeave(() => clearInterval(iv));
    view.append(h('div', { class: 'run bowl' },
      h('div', { class: 'run-head' }, h('div', null, h('div', { class: 'kicker' }, 'Round ' + round + ' of 3 · worth ' + worth + (worth === 1 ? ' point' : ' points')), h('strong', null, 'Question ' + (B.i + 1) + ' of ' + n)), timerEl, h('button', { class: 'btn ghost small', type: 'button', onclick: () => { B.ids = B.ids.slice(0, B.log.length); finishBowl(B); A.render(); } }, 'End match')),
      h('div', { class: 'meter thin' }, h('i', { style: 'width:' + pct(B.i, n) + '%' })),
      h('div', { class: 'qcard' }, h('div', { class: 'q-stem big', html: q.q }), h('div', { class: 'opts' }, optEls)),
      h('p', { class: 'coach' }, TIPS[B.i % TIPS.length]),
      h('div', { class: 'team-board' }, rows.map(r => r.el)), h('div', { class: 'run-foot' }, h('span'), lockBtn), after));
    if (B.locked) { clearInterval(iv); reveal(); } else tick();
  }
  function finishBowl(B) { if (B.phase === 'done') return; B.phase = 'done'; const n = B.log.length; if (n) A.addSession({ k: 'bowl', n, right: B.log.filter(l => l.picks[0] === A.q(l.id).a).length, label: B.teams.length > 1 ? B.teams.length + ' teams' : 'Solo' }); }
  function bowlResults(view, B) {
    const max = B.log.reduce((s, l) => s + l.worth, 0); const order = B.teams.map((t, i) => ({ t, s: B.score[i], i })).sort((a, b) => b.s - a.s);
    view.append(A.pageHead("Scholar's Bowl", B.teams.length > 1 ? order[0].t + ' leads with ' + order[0].s + ' points' : B.score[0] + ' of ' + max + ' points', B.log.length + ' questions played.'));
    view.append(h('section', { class: 'panel' }, h('div', { class: 'perf' }, order.map(o => h('div', { class: 'perf-row' }, h('span', { class: 'perf-l' }, o.t), h('div', { class: 'meter' }, h('i', { style: 'width:' + pct(o.s, max) + '%' })), h('span', { class: 'perf-v' }, o.s + ' / ' + max)))),
      h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => { A.live.bowl = null; A.render(); } }, 'New match'), h('a', { class: 'btn ghost', href: '#dashboard' }, 'Dashboard'))));
    view.append(h('section', { class: 'panel' }, h('h2', null, 'Question by question'), B.log.map((l, k) => { const q = A.q(l.id); return h('div', { class: 'qcard review' }, h('div', { class: 'q-num' }, 'Question ' + (k + 1) + ' · ' + l.worth + (l.worth === 1 ? ' point' : ' points')), h('div', { class: 'q-stem', html: q.q }), h('div', { class: 'q-ans' }, 'Answer: ' + L[q.a] + '. ', h('span', { html: q.o[q.a] })), h('div', { class: 'chips' }, B.teams.map((t, ti) => h('span', { class: 'chip ' + (l.picks[ti] === q.a ? 'good' : 'bad') }, t + ': ' + (l.picks[ti] == null ? 'no answer' : L[l.picks[ti]])))), afterInfo(q)); })));
  }
})();
