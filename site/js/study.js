/* Study workspaces: Dashboard, Syllabus map, Learn, Review, skill guides. */
(function () {
  'use strict';
  const A = window.APP, WSC = window.WSC, { h, $, $$, pct, strip, ago } = A;
  const S = () => A.S;

  /* ---------- statistics ---------- */
  function topicAcc(id) { let seen = 0, right = 0, uniq = 0; for (const q of A.topicQuestions(id)) { const r = S().q[q.id]; if (r) { seen += r[0]; right += r[1]; uniq++; } } return { seen, right, uniq, total: A.topicQuestions(id).length }; }
  function secStats(sec) {
    const o = { total: sec.topics.length, studied: 0, opened: 0, seen: 0, right: 0, uniq: 0, qTotal: 0 };
    for (const id of sec.topics) { const st = A.topicState(id); if (st === 2) o.studied++; else if (st === 1) o.opened++; const a = topicAcc(id); o.seen += a.seen; o.right += a.right; o.uniq += a.uniq; o.qTotal += a.total; }
    return o;
  }
  function groupStats(keyFn) { const g = {}; for (const q of WSC.questions) { const r = S().q[q.id]; if (!r) continue; const k = keyFn(q); const o = g[k] || (g[k] = { seen: 0, right: 0 }); o.seen += r[0]; o.right += r[1]; } return g; }
  function weakTopics() {
    return A.topicOrder.map(id => ({ id, ...topicAcc(id) })).filter(x => x.seen >= 3 && x.right / x.seen < 0.7).sort((a, b) => (a.right / a.seen) - (b.right / b.seen));
  }
  A.stats = { topicAcc, secStats, weakTopics };

  const bar = (value, cls) => h('div', { class: 'meter ' + (cls || '') }, h('i', { style: 'width:' + Math.max(0, Math.min(100, value)) + '%' }));
  const accClass = (p) => p >= 75 ? 'good' : p >= 50 ? 'mid' : 'low';
  const topicLink = (id, label) => h('a', { href: '#learn-' + id }, label || A.topic(id).title);
  const startQuiz = (ids, label) => { A.live.pendingQuiz = { ids, label }; A.go('bank-run'); };
  A.startQuiz = startQuiz;

  /* ---------- Dashboard ---------- */
  A.route('dashboard', function (view) {
    const st = S(); const total = A.topicOrder.length; const studied = A.topicOrder.filter(id => A.topicState(id) === 2).length;
    const answered = Object.keys(st.q).length; const attempts = Object.values(st.q).reduce((n, r) => n + r[0], 0); const right = Object.values(st.q).reduce((n, r) => n + r[1], 0);
    const mistakes = A.mistakes(); const weak = weakTopics();
    const today = new Date(); today.setHours(0, 0, 0, 0); const days = Math.round((A.EVENT.date - today) / 86400000);
    const left = total - studied;
    const pace = days > 0 && left > 0 ? Math.ceil(left / days) + ' units a day finishes the outline before the round opens.' : left === 0 ? 'Every unit is marked as studied. Keep drilling the questions.' : '';
    view.append(A.pageHead('Dashboard', 'Where you are on the road to Yokohama', (days > 0 ? days + (days === 1 ? ' day' : ' days') + ' until the Global Round opens on 11 December. ' : '') + pace));

    /* headline numbers */
    view.append(h('section', { class: 'stat-row' },
      stat(studied + ' / ' + total, 'units studied', bar(pct(studied, total))),
      stat(answered + ' / ' + WSC.questions.length, 'questions attempted', bar(pct(answered, WSC.questions.length))),
      stat(attempts ? pct(right, attempts) + '%' : 'n/a', 'accuracy over ' + attempts + ' answers', attempts ? bar(pct(right, attempts), accClass(pct(right, attempts))) : null),
      stat(String(mistakes.length), mistakes.length === 1 ? 'question to revisit' : 'questions to revisit', mistakes.length ? h('a', { href: '#review', class: 'stat-link' }, 'Open the mistake list') : null)));

    /* next steps */
    const steps = [];
    const lastId = st.last.topic; if (lastId && A.topicState(lastId) === 1 && A.topic(lastId)) steps.push(['Finish reading', A.topic(lastId).title, 'You opened this unit ' + ago(A.topicRec(lastId).t) + ' and have not marked it as studied.', 'Continue', () => A.go('learn-' + lastId)]);
    if (mistakes.length) steps.push(['Fix mistakes', mistakes.length + (mistakes.length === 1 ? ' question you last answered wrongly' : ' questions you last answered wrongly'), 'Each one leaves the list once you answer it correctly.', 'Drill them', () => startQuiz(A.shuffle(mistakes).slice(0, 20).map(q => q.id), 'Mistakes to fix')]);
    if (weak.length) { const w = weak[0]; steps.push(['Weakest unit', A.topic(w.id).title, pct(w.right, w.seen) + '% correct over ' + w.seen + ' answers. Re-read it, then try its questions again.', 'Re-read', () => A.go('learn-' + w.id)]); }
    const untested = A.topicOrder.filter(id => A.topicState(id) === 2 && !topicAcc(id).uniq && A.topicQuestions(id).length);
    if (untested.length) steps.push(['Test what you read', untested.length + (untested.length === 1 ? ' studied unit has' : ' studied units have') + ' no question attempts', 'Reading feels like knowing. Questions show whether it stuck.', 'Quiz these units', () => startQuiz(A.shuffle(untested.flatMap(id => A.shuffle(A.topicQuestions(id)).slice(0, 3))).slice(0, 20).map(q => q.id), 'Studied but untested')]);
    const next = A.topicOrder.find(id => A.topicState(id) === 0 && A.topic(id) && !A.topic(id).missing);
    if (next) { const sec = A.sec(A.topic(next).sec); steps.push(['Next new unit', A.topic(next).title, 'Section ' + sec.num + ', ' + sec.title + '.', 'Start', () => A.go('learn-' + next)]); }
    const lastCh = st.sessions.filter(x => x.k === 'challenge').pop();
    if (answered >= 30 && (!lastCh || Date.now() - lastCh.ts > 2 * 86400000)) steps.push(['Timed practice', lastCh ? 'Your last Challenge was ' + ago(lastCh.ts) : 'You have not sat a timed Challenge yet', 'Pacing only improves under the clock.', 'Open the Challenge', () => A.go('challenge')]);
    if (!Object.keys(st.writing).length && WSC.prompts.length) steps.push(['Writing', 'No written responses yet', 'Plan and write one prompt against the clock, then compare it with two model answers.', 'Choose a prompt', () => A.go('writing')]);
    if (!Object.keys(st.debate).length && WSC.motions.length) steps.push(['Debate', 'No cases prepared yet', 'Take a motion, get a side at random, and build a case in 15 minutes.', 'Choose a motion', () => A.go('debate')]);
    if (steps.length) view.append(h('section', { class: 'panel' }, h('h2', null, 'What to do next'),
      h('ol', { class: 'steps' }, steps.slice(0, 5).map(([k, title, why, cta, fn]) => h('li', null, h('div', { class: 'step-k' }, k), h('div', { class: 'step-main' }, h('strong', null, title), h('span', null, why)), h('button', { class: 'btn', type: 'button', onclick: fn }, cta))))));

    /* the route */
    const route = h('section', { class: 'panel' }, h('h2', null, 'The outline, section by section'),
      h('p', { class: 'hint' }, 'One block per study unit: filled when you have marked it studied, outlined when opened. Accuracy counts every answer you have given in that section.'));
    const table = h('div', { class: 'route' });
    WSC.sections.forEach(sec => {
      const s = secStats(sec); const acc = s.seen ? pct(s.right, s.seen) : null;
      table.append(h('a', { class: 'route-row', href: '#learn-' + sec.id },
        A.shield(sec.num), h('span', { class: 'route-title' }, sec.title),
        h('span', { class: 'route-blocks' }, sec.topics.map(id => h('i', { class: 's' + A.topicState(id), title: A.topic(id).title }))),
        h('span', { class: 'route-n' }, s.studied + '/' + s.total),
        h('span', { class: 'route-acc ' + (acc == null ? '' : accClass(acc)) }, acc == null ? 'no answers' : acc + '% of ' + s.seen)));
    });
    route.append(table); view.append(route);

    /* performance */
    const perf = h('section', { class: 'panel two' });
    const byType = groupStats(q => q.type); const byDiff = groupStats(q => q.diff);
    const perfList = (title, keys, labels, g) => h('div', null, h('h2', null, title), h('div', { class: 'perf' }, keys.map(k => { const o = g[k]; const p = o ? pct(o.right, o.seen) : null; return h('div', { class: 'perf-row' }, h('span', { class: 'perf-l' }, labels[k]), p == null ? h('span', { class: 'perf-none' }, 'not attempted') : [bar(p, accClass(p)), h('span', { class: 'perf-v' }, p + '%'), h('span', { class: 'perf-n' }, o.seen + ' answers')]); })));
    perf.append(perfList('By kind of question', ['fact', 'concept', 'interpret', 'connect'], A.TYPES, byType), perfList('By difficulty', [1, 2, 3], A.DIFF, byDiff));
    view.append(perf);

    const weakPanel = h('section', { class: 'panel' }, h('h2', null, 'Where you lose marks'));
    if (!weak.length) weakPanel.append(h('p', { class: 'hint' }, attempts < 20 ? 'Answer at least three questions on a unit and it will be ranked here if you score under 70% on it.' : 'No unit with three or more answers is under 70%. Widen your practice to units you have not tested.'));
    else weakPanel.append(h('table', { class: 'tbl' }, h('thead', null, h('tr', null, h('th', null, 'Unit'), h('th', null, 'Section'), h('th', { class: 'num' }, 'Correct'), h('th', { class: 'num' }, 'Answers'), h('th', null, ''))),
      h('tbody', null, weak.slice(0, 8).map(w => h('tr', null, h('td', null, topicLink(w.id)), h('td', null, A.sec(A.topic(w.id).sec).num + '. ' + A.sec(A.topic(w.id).sec).title), h('td', { class: 'num ' + accClass(pct(w.right, w.seen)) }, pct(w.right, w.seen) + '%'), h('td', { class: 'num' }, w.seen),
        h('td', { class: 'row-actions' }, h('button', { class: 'btn small', type: 'button', onclick: () => startQuiz(A.shuffle(A.topicQuestions(w.id)).map(q => q.id), A.topic(w.id).title) }, 'Drill')))))));
    view.append(weakPanel);

    /* recent sessions + compose */
    const recent = st.sessions.slice(-8).reverse(); const kinds = { bank: 'Question bank', challenge: "Scholar's Challenge", bowl: "Scholar's Bowl" };
    const two = h('section', { class: 'panel two' });
    two.append(h('div', null, h('h2', null, 'Recent practice'), recent.length ? h('table', { class: 'tbl' }, h('tbody', null, recent.map(x => h('tr', null, h('td', null, kinds[x.k] || x.k, x.label ? h('span', { class: 'sub' }, x.label) : null), h('td', { class: 'num' }, x.k === 'challenge' ? x.score.toFixed(1) + ' / ' + x.n : x.right + ' / ' + x.n), h('td', { class: 'num sub' }, ago(x.ts)))))) : h('p', { class: 'hint' }, 'Sessions you finish in the question bank, Challenge and Bowl are listed here with their scores.')));
    const wn = Object.values(st.writing).filter(w => A.words(w.draft) >= 50).length; const dn = Object.keys(st.debate).length;
    two.append(h('div', null, h('h2', null, 'Writing and debate'), h('div', { class: 'perf' },
      h('div', { class: 'perf-row' }, h('span', { class: 'perf-l' }, 'Responses drafted'), bar(pct(wn, WSC.prompts.length)), h('span', { class: 'perf-v' }, wn + ' / ' + WSC.prompts.length)),
      h('div', { class: 'perf-row' }, h('span', { class: 'perf-l' }, 'Cases prepared'), bar(pct(dn, WSC.motions.length)), h('span', { class: 'perf-v' }, dn + ' / ' + WSC.motions.length)),
      h('div', { class: 'perf-row' }, h('span', { class: 'perf-l' }, 'Skill guides read'), bar(pct(Object.keys(st.guides).length, WSC.guides.length)), h('span', { class: 'perf-v' }, Object.keys(st.guides).length + ' / ' + WSC.guides.length)))));
    view.append(two);

    /* data */
    const io = h('textarea', { class: 'io', id: 'dataIo', rows: '4', placeholder: 'Paste exported progress here, then choose Import.', 'aria-label': 'Progress data' });
    view.append(h('section', { class: 'panel' }, h('h2', null, 'Your saved progress'),
      h('p', { class: 'hint' }, 'Progress is saved automatically' + (A.cloud.state === 'synced' ? ' to your account and in this browser.' : ' in this browser. To move it to another device, export it here and import it there.')),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn', type: 'button', onclick: () => { io.value = A.exportData(); io.select(); try { navigator.clipboard.writeText(io.value).then(() => A.toast('Progress copied to the clipboard.'), () => A.toast('Copy the text in the box.')); } catch (e) { A.toast('Copy the text in the box.'); } } }, 'Export'),
        h('button', { class: 'btn', type: 'button', onclick: () => { try { A.importData(io.value); A.toast('Progress imported.'); A.paintFoot(); A.render(); } catch (e) { A.toast('That text is not a progress export.'); } } }, 'Import'),
        resetButton()), io,
      h('p', { class: 'hint fine' }, 'Content built ' + WSC.meta.built + ' from the official 2026 outline at scholarscup.org/themes/2026. ' + (WSC.meta.counts.topics || 0) + ' units, ' + (WSC.meta.counts.questions || 0) + ' questions, ' + (WSC.meta.counts.prompts || 0) + ' writing prompts, ' + (WSC.meta.counts.motions || 0) + ' motions. Unit explanations, questions, prompts and motions are this platform\'s own preparation material, not official World Scholar\'s Cup content.')));
  }, { title: 'Dashboard' });
  function stat(value, label, extra) { return h('div', { class: 'stat' }, h('div', { class: 'stat-v' }, value), h('div', { class: 'stat-l' }, label), extra); }
  function resetButton() {
    const b = h('button', { class: 'btn danger', type: 'button' }, 'Erase all progress'); let armed = false, t;
    b.onclick = () => { if (!armed) { armed = true; b.textContent = 'Press again to erase everything'; t = setTimeout(() => { armed = false; b.textContent = 'Erase all progress'; }, 4000); return; } clearTimeout(t); A.resetData(); A.paintFoot(); A.toast('All progress erased.'); A.render(); };
    return b;
  }

  /* ---------- Syllabus map ---------- */
  A.route('syllabus', function (view) {
    const F = A.live.syl || (A.live.syl = { status: 'all', text: '', open: {} });
    view.append(A.pageHead('Syllabus map', 'Every item the 2026 outline names', 'The 15 section titles and the items listed under each unit come from the official outline, “Are We There Yet?”. The grouping into study units, the unit titles and all explanations are this platform\'s. Each item is traced to the unit that teaches it.'));
    const counts = { all: A.topicOrder.length, 0: 0, 1: 0, 2: 0 }; A.topicOrder.forEach(id => counts[A.topicState(id)]++);
    const list = h('div', { class: 'syl' });
    const input = h('input', { type: 'search', id: 'sylFilter', placeholder: 'Filter by item or unit name', value: F.text, 'aria-label': 'Filter the syllabus', oninput: (e) => { F.text = e.target.value; paint(); } });
    const tabsHost = h('div');
    const paintTabs = () => { tabsHost.innerHTML = ''; tabsHost.append(A.tabs([['all', 'All units', counts.all], ['0', 'Not started', counts[0]], ['1', 'In progress', counts[1]], ['2', 'Studied', counts[2]]], F.status, (k) => { F.status = k; paintTabs(); paint(); })); };
    view.append(h('div', { class: 'toolbar' }, tabsHost, input,
      h('button', { class: 'btn ghost', type: 'button', onclick: () => { const all = WSC.sections.every(s => F.open[s.id]); WSC.sections.forEach(s => F.open[s.id] = !all); paint(); } }, 'Expand or collapse all')), list);
    function paint() {
      list.innerHTML = ''; const needle = A.fold(F.text.trim()); let shown = 0;
      WSC.sections.forEach(sec => {
        const rows = sec.topics.filter(id => { const t = A.topic(id); if (F.status !== 'all' && String(A.topicState(id)) !== F.status) return false; return !needle || A.fold(t.title + ' ' + t.items.join(' ')).includes(needle); });
        if (!rows.length) return; shown += rows.length;
        const s = secStats(sec); const open = needle || F.status !== 'all' ? true : !!F.open[sec.id];
        const body = h('div', { class: 'syl-body', hidden: !open });
        rows.forEach(id => {
          const t = A.topic(id); const n = A.topicQuestions(id).length; const a = topicAcc(id);
          body.append(h('div', { class: 'syl-topic' },
            h('div', { class: 'syl-main' }, A.statusDot(A.topicState(id)), h('a', { class: 'syl-title', href: '#learn-' + id }, t.title), A.topicRec(id).b ? h('span', { class: 'tag amber' }, 'Marked') : null),
            h('div', { class: 'chips items' }, t.items.map(it => h('span', { class: 'chip' + (needle && A.fold(it).includes(needle) ? ' hit' : '') }, it))),
            h('div', { class: 'syl-meta' }, t.missing ? h('span', { class: 'tag red' }, 'Content not built') : h('span', null, (t.words || 0).toLocaleString() + ' words'), h('span', null, n + ' questions' + (a.seen ? ', ' + pct(a.right, a.seen) + '% correct' : '')),
              n ? h('button', { class: 'link', type: 'button', onclick: () => startQuiz(A.shuffle(A.topicQuestions(id)).map(q => q.id), t.title) }, 'Practise') : null)));
        });
        const head = h('button', { class: 'syl-head', type: 'button', 'aria-expanded': open ? 'true' : 'false', onclick: () => { F.open[sec.id] = body.hidden; body.hidden = !body.hidden; head.setAttribute('aria-expanded', body.hidden ? 'false' : 'true'); } },
          A.shield(sec.num), h('span', { class: 'syl-sec' }, sec.title), h('span', { class: 'syl-count' }, s.studied + ' of ' + s.total + ' studied'), h('span', { class: 'route-blocks' }, sec.topics.map(id => h('i', { class: 's' + A.topicState(id) }))));
        list.append(h('section', { class: 'syl-section' }, head, body));
      });
      if (!shown) list.append(h('div', { class: 'empty' }, h('p', null, 'No unit matches this filter.')));
    }
    paintTabs(); paint();
  }, { title: 'Syllabus map' });

  /* ---------- Learn ---------- */
  function learnNav(currentTopic, currentSec) {
    const nav = h('nav', { class: 'learn-nav', 'aria-label': 'Units' });
    WSC.sections.forEach(sec => {
      const open = sec.id === currentSec; const s = secStats(sec);
      const body = h('div', { class: 'ln-body', hidden: !open }, sec.topics.map(id => h('a', { href: '#learn-' + id, class: id === currentTopic ? 'on' : '' }, A.statusDot(A.topicState(id)), h('span', null, A.topic(id).title))));
      const head = h('button', { type: 'button', class: 'ln-head' + (open ? ' on' : ''), 'aria-expanded': open ? 'true' : 'false', onclick: () => { body.hidden = !body.hidden; head.setAttribute('aria-expanded', body.hidden ? 'false' : 'true'); } }, A.shield(sec.num), h('span', { class: 'ln-title' }, sec.title), h('span', { class: 'ln-n' }, s.studied + '/' + s.total));
      nav.append(head, body);
    });
    return nav;
  }
  A.route('learn', function (view, arg) {
    const topic = arg && WSC.topics[arg] ? WSC.topics[arg] : null;
    const sec = topic ? A.sec(topic.sec) : (arg && A.sec(arg)) || null;
    const nav = learnNav(topic && topic.id, sec && sec.id);
    const drawer = h('details', { class: 'learn-drawer' }, h('summary', null, 'Browse all units'), learnNav(topic && topic.id, sec && sec.id));
    const reader = h('article', { class: 'reader' });
    view.append(h('div', { class: 'learn' }, nav, h('div', { class: 'learn-main' }, drawer, reader)));
    if (topic) paintTopic(reader, topic, sec); else if (sec) paintSection(reader, sec); else paintLearnHome(reader);
    const on = $('.learn-nav a.on', view); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'center' });
  }, { title: 'Learn' });

  function paintLearnHome(reader) {
    reader.append(A.pageHead('Learn', 'The theory, unit by unit', 'Each unit starts with what the official outline asks, then teaches the background you need, the terms, the links to other subjects, what is disputed, and where to read further.'));
    const last = S().last.topic;
    if (last && A.topic(last)) reader.append(h('a', { class: 'resume', href: '#learn-' + last }, h('span', { class: 'kicker' }, 'Pick up where you stopped'), h('strong', null, A.topic(last).title), h('span', { class: 'sub' }, 'Opened ' + ago(A.topicRec(last).t))));
    reader.append(h('div', { class: 'sec-grid' }, WSC.sections.map(sec => { const s = secStats(sec); return h('a', { class: 'sec-card', href: '#learn-' + sec.id }, A.shield(sec.num), h('strong', null, sec.title), h('span', { class: 'sub' }, s.total + ' units, ' + s.studied + ' studied'), h('span', { class: 'route-blocks' }, sec.topics.map(id => h('i', { class: 's' + A.topicState(id) })))); })));
  }
  function paintSection(reader, sec) {
    const s = secStats(sec);
    reader.append(A.pageHead('Section ' + sec.num + ' of the official outline', sec.title, s.studied + ' of ' + s.total + ' units studied' + (s.seen ? ', ' + pct(s.right, s.seen) + '% correct over ' + s.seen + ' answers.' : '.')));
    reader.append(h('div', { class: 'unit-list' }, sec.topics.map((id, i) => { const t = A.topic(id); return h('a', { class: 'unit-row', href: '#learn-' + id }, h('span', { class: 'unit-n' }, sec.num + '.' + (i + 1)), h('span', { class: 'unit-main' }, h('strong', null, t.title), h('span', { class: 'sub' }, t.items.slice(0, 6).join(' · ') + (t.items.length > 6 ? ' · and ' + (t.items.length - 6) + ' more' : ''))), A.statusDot(A.topicState(id))); })));
    const qs = sec.topics.flatMap(id => A.topicQuestions(id));
    if (qs.length) reader.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => startQuiz(A.shuffle(qs).slice(0, 20).map(q => q.id), 'Section ' + sec.num) }, 'Practise 20 questions on this section')));
  }
  function paintTopic(reader, t, sec) {
    if (!t.missing) A.openTopic(t.id);
    const idx = A.topicOrder.indexOf(t.id); const prev = A.topicOrder[idx - 1], next = A.topicOrder[idx + 1];
    const studiedBtn = h('button', { class: 'btn', type: 'button' }); const markBtn = h('button', { class: 'btn ghost', type: 'button' });
    const paintBtns = () => { const st = A.topicState(t.id); studiedBtn.textContent = st === 2 ? 'Studied ✓' : 'Mark as studied'; studiedBtn.classList.toggle('primary', st !== 2); studiedBtn.classList.toggle('done', st === 2); markBtn.textContent = A.topicRec(t.id).b ? 'Marked for review ✓' : 'Mark for review'; markBtn.classList.toggle('amber', !!A.topicRec(t.id).b); };
    studiedBtn.onclick = () => { A.setStudied(t.id, A.topicState(t.id) !== 2); paintBtns(); $$('.learn-nav a.on .dot').forEach(d => d.className = 'dot s' + A.topicState(t.id)); };
    markBtn.onclick = () => { A.toggleMark(t.id); paintBtns(); };
    paintBtns();
    reader.append(h('header', { class: 'page-head' },
      h('div', { class: 'kicker' }, h('a', { href: '#learn-' + sec.id }, 'Section ' + sec.num + ' · ' + sec.title)),
      h('h1', null, t.title), A.chips(t.disciplines, 'disc'), h('div', { class: 'btn-row' }, studiedBtn, markBtn)));
    if (t.missing) { reader.append(h('div', { class: 'callout red' }, h('p', null, 'The explanation for this unit has not been built yet. The official items it must cover are: ' + t.items.join('; ') + '.'))); return; }

    const official = t.sources.filter(s => s.kind === 'official');
    reader.append(h('section', { class: 'official' }, h('h2', null, 'What the official outline asks'), h('p', { html: t.official }),
      h('div', { class: 'chips items' }, t.items.map(it => h('span', { class: 'chip' }, it))),
      official.length ? h('div', { class: 'official-links' }, h('span', { class: 'sub' }, 'Linked by the outline:'), official.map(s => h('a', { href: s.url, target: '_blank', rel: 'noopener', html: s.label }))) : null));

    const body = h('div', { class: 'prose', html: t.html });
    const heads = $$('h3, h4', body);
    if (heads.length >= 4) reader.append(h('details', { class: 'toc', open: heads.length <= 14 }, h('summary', null, 'In this unit'), h('ol', null, heads.map(el => h('li', { class: el.tagName === 'H4' ? 'sub2' : '' }, h('button', { class: 'link', type: 'button', onclick: () => { el.scrollIntoView({ block: 'start' }); el.classList.add('flash'); } }, el.textContent))))));
    reader.append(h('div', { class: 'supp-label' }, 'Explanation (this platform\'s research, not official text)'), body);

    if (t.terms.length) reader.append(h('section', { class: 'block' }, h('h2', null, 'Key terms'), h('dl', { class: 'terms' }, t.terms.map(([term, def]) => [h('dt', { html: term }), h('dd', { html: def })]))));
    if (t.connections.length) reader.append(h('section', { class: 'block' }, h('h2', null, 'Connections across the syllabus'), h('div', { class: 'conns' }, t.connections.map(c => h('div', { class: 'conn' }, c.to ? h('a', { class: 'conn-to', href: '#learn-' + c.to }, h('span', { class: 'sub' }, 'Section ' + A.sec(A.topic(c.to).sec).num), A.topic(c.to).title) : h('span', { class: 'conn-to plain' }, h('span', { class: 'sub' }, 'Beyond the outline'), c.label), h('p', { html: c.text }))))));
    if (t.disputed) reader.append(h('section', { class: 'block callout amber' }, h('h2', null, 'Uncertain or disputed'), h('div', { class: 'prose small', html: t.disputed })));
    if (t.prompts.length) reader.append(h('section', { class: 'block' }, h('h2', null, 'Discuss with your team'), h('ul', { class: 'discuss' }, t.prompts.map(p => h('li', { html: p })))));

    const qs = A.topicQuestions(t.id);
    if (qs.length) {
      const sorted = qs.slice().sort((a, b) => (A.qStat(a.id).seen - A.qStat(b.id).seen) || (a.diff - b.diff)).slice(0, 3);
      const check = h('section', { class: 'block' }, h('h2', null, 'Check yourself'), h('p', { class: 'hint' }, 'Three of the ' + qs.length + ' questions on this unit. Your answers count towards your statistics.'));
      sorted.forEach(q => check.append(A.questionCard(q, { compact: true })));
      check.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn', type: 'button', onclick: () => startQuiz(A.shuffle(qs).map(q => q.id), t.title) }, 'Practise all ' + qs.length + ' questions on this unit')));
      reader.append(check);
    }
    const research = t.sources.filter(s => s.kind !== 'official');
    if (t.sources.length) reader.append(h('section', { class: 'block' }, h('h2', null, 'Sources and further reading'),
      official.length ? [h('h3', { class: 'mini' }, 'Linked by the official outline'), h('ul', { class: 'sources' }, official.map(s => h('li', null, h('a', { href: s.url, target: '_blank', rel: 'noopener', html: s.label }))))] : null,
      research.length ? [h('h3', { class: 'mini' }, 'Used for this explanation'), h('ul', { class: 'sources' }, research.map(s => h('li', null, h('a', { href: s.url, target: '_blank', rel: 'noopener', html: s.label }))))] : null));

    const note = h('textarea', { id: 'note-' + t.id, class: 'note', rows: '4', placeholder: 'Your own notes on this unit. Saved automatically.' }); note.value = A.topicRec(t.id).n || '';
    let nt; note.addEventListener('input', () => { clearTimeout(nt); nt = setTimeout(() => A.setNote(t.id, note.value), 400); });
    reader.append(h('section', { class: 'block' }, h('h2', null, h('label', { for: 'note-' + t.id }, 'My notes')), note));
    reader.append(h('nav', { class: 'prevnext' }, prev ? h('a', { href: '#learn-' + prev }, h('span', { class: 'sub' }, 'Previous'), A.topic(prev).title) : h('span'), next ? h('a', { class: 'next', href: '#learn-' + next }, h('span', { class: 'sub' }, 'Next'), A.topic(next).title) : h('span')));
  }

  /* ---------- Review ---------- */
  A.route('review', function (view) {
    const F = A.live.review || (A.live.review = { tab: 'mistakes' });
    const st = S(); const mistakes = A.mistakes();
    const marked = A.topicOrder.filter(id => A.topicRec(id).b); const unfinished = A.topicOrder.filter(id => A.topicState(id) === 1);
    const qmarked = Object.keys(st.qb).map(A.q).filter(Boolean); const notes = A.topicOrder.filter(id => (A.topicRec(id).n || '').trim());
    view.append(A.pageHead('Review', 'Everything you set aside to come back to', 'Questions you last answered wrongly, units and questions you marked, units you opened but did not finish, and your notes.'));
    const host = h('div');
    view.append(A.tabs([['mistakes', 'Mistakes', mistakes.length], ['marked', 'Marked units', marked.length], ['qmarked', 'Marked questions', qmarked.length], ['unfinished', 'Unfinished units', unfinished.length], ['notes', 'Notes', notes.length]], F.tab, (k) => { F.tab = k; A.keepScroll = true; A.render(); }), host);
    const empty = (msg) => host.append(h('div', { class: 'empty' }, h('p', null, msg)));
    const unitRows = (ids, extra) => h('div', { class: 'unit-list' }, ids.map(id => { const t = A.topic(id); const sec = A.sec(t.sec); return h('a', { class: 'unit-row', href: '#learn-' + id }, h('span', { class: 'unit-n' }, 'S' + sec.num), h('span', { class: 'unit-main' }, h('strong', null, t.title), h('span', { class: 'sub' }, extra ? extra(id) : sec.title)), A.statusDot(A.topicState(id))); }));
    if (F.tab === 'mistakes') {
      if (!mistakes.length) return empty('No mistakes waiting. A question appears here when your most recent answer to it was wrong, and leaves when you get it right.');
      const bySec = {}; mistakes.forEach(q => (bySec[q.sec] = bySec[q.sec] || []).push(q));
      host.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => startQuiz(A.shuffle(mistakes).slice(0, 25).map(q => q.id), 'Mistakes to fix') }, 'Drill ' + Math.min(25, mistakes.length) + ' of them now')));
      WSC.sections.forEach(sec => { const qs = bySec[sec.id]; if (!qs) return; host.append(h('h2', { class: 'list-h' }, A.shield(sec.num), sec.title, h('span', { class: 'sub' }, qs.length + ' to fix')), h('ul', { class: 'q-list' }, qs.map(q => h('li', null, h('span', { class: 'q-text', html: q.q }), h('span', { class: 'q-meta' }, topicLink(q.topic), h('button', { class: 'link', type: 'button', onclick: () => startQuiz([q.id], 'One question') }, 'Try again')))))); });
    } else if (F.tab === 'marked') { marked.length ? host.append(unitRows(marked)) : empty('Use “Mark for review” on any unit to collect the hard ones here.'); }
    else if (F.tab === 'qmarked') {
      if (!qmarked.length) return empty('Mark a question while practising and it is kept here.');
      host.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => startQuiz(A.shuffle(qmarked).map(q => q.id), 'Marked questions') }, 'Practise marked questions')), h('ul', { class: 'q-list' }, qmarked.map(q => h('li', null, h('span', { class: 'q-text', html: q.q }), h('span', { class: 'q-meta' }, topicLink(q.topic), h('button', { class: 'link', type: 'button', onclick: () => { A.toggleQMark(q.id); A.keepScroll = true; A.render(); } }, 'Remove mark'))))));
    } else if (F.tab === 'unfinished') { unfinished.length ? host.append(unitRows(unfinished, id => 'Opened ' + ago(A.topicRec(id).t))) : empty('Units you open but do not mark as studied wait here.'); }
    else { notes.length ? host.append(h('div', { class: 'notes-list' }, notes.map(id => h('div', { class: 'note-card' }, topicLink(id), h('p', { text: A.topicRec(id).n }))))) : empty('Notes you write at the bottom of a unit are gathered here.'); }
  }, { title: 'Review' });

  /* ---------- skill guides ---------- */
  const AREA = { writing: ['writing', 'Collaborative Writing'], debate: ['debate', 'Team Debate'], bowl: ['bowl', "Scholar's Bowl"], challenge: ['challenge', "Scholar's Challenge"] };
  A.route('guide', function (view, arg) {
    const g = WSC.guides.find(x => x.id === arg); if (!g) { A.go('dashboard'); return; }
    const area = AREA[g.area] || AREA.writing; const sibs = WSC.guides.filter(x => x.area === g.area); const i = sibs.indexOf(g);
    $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.key === area[0]));
    if (!S().guides[g.id]) { S().guides[g.id] = Date.now(); A.save(); }
    view.append(h('article', { class: 'reader solo' }, h('header', { class: 'page-head' }, h('div', { class: 'kicker' }, h('a', { href: '#' + area[0] }, area[1] + ' · skill guide ' + (i + 1) + ' of ' + sibs.length)), h('h1', { html: g.title }), g.summary ? h('p', { class: 'lede', html: g.summary }) : null),
      h('div', { class: 'prose', html: g.html }),
      h('nav', { class: 'prevnext' }, sibs[i - 1] ? h('a', { href: '#guide-' + sibs[i - 1].id }, h('span', { class: 'sub' }, 'Previous guide'), h('span', { html: sibs[i - 1].title })) : h('span'), sibs[i + 1] ? h('a', { class: 'next', href: '#guide-' + sibs[i + 1].id }, h('span', { class: 'sub' }, 'Next guide'), h('span', { html: sibs[i + 1].title })) : h('a', { class: 'next', href: '#' + area[0] }, h('span', { class: 'sub' }, 'Back to'), area[1]))));
  }, { title: 'Skill guide' });
  A.guideList = function (area) {
    const gs = WSC.guides.filter(g => g.area === area); if (!gs.length) return h('div', { class: 'empty' }, h('p', null, 'No guides yet.'));
    return h('div', { class: 'unit-list' }, gs.map((g, i) => h('a', { class: 'unit-row', href: '#guide-' + g.id }, h('span', { class: 'unit-n' }, String(i + 1)), h('span', { class: 'unit-main' }, h('strong', { html: g.title }), h('span', { class: 'sub', html: g.summary })), h('span', { class: 'dot s' + (S().guides[g.id] ? 2 : 0), title: S().guides[g.id] ? 'Read' : 'Not read' }))));
  };
})();
