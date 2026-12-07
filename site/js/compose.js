/* Compose workspaces: Collaborative Writing and Team Debate. */
(function () {
  'use strict';
  const A = window.APP, WSC = window.WSC, { h, $, $$, strip, ago, words } = A;

  /* autosaving textarea bound to obj[key] */
  function field(obj, key, chunk, attrs) {
    const el = h('textarea', Object.assign({ rows: '3' }, attrs || {})); el.value = obj[key] || ''; let t;
    el.addEventListener('input', () => { obj[key] = el.value; obj.ts = Date.now(); clearTimeout(t); t = setTimeout(() => A.save(chunk), 500); attrs && attrs.oninputx && attrs.oninputx(el.value); });
    return el;
  }
  const labelled = (id, label, hint, control) => h('div', { class: 'fld' }, h('label', { for: id }, label), hint ? h('div', { class: 'hint' }, hint) : null, control);
  /* timer with a choice of lengths */
  function flexTimer(label, minutes, choices, opts) {
    const w = A.timerWidget(label, minutes * 60, opts);
    if (choices && choices.length > 1) { const sel = h('select', { 'aria-label': label + ' length', class: 'timer-sel' }, choices.map(m => h('option', { value: m, selected: m === minutes }, m + ' min'))); sel.onchange = () => w.cd.reset(+sel.value * 60); w.el.append(sel); }
    return w.el;
  }
  const topicRef = (e) => e.to ? h('a', { href: '#learn-' + e.to }, A.topic(e.to).title) : h('strong', null, e.label || '');
  const subnav = (base, steps, cur) => A.tabs(steps, cur, (k) => { A.live[base + 'Step'] = k; A.keepScroll = true; A.render(); });

  /* ================= Collaborative Writing ================= */
  A.route('writing', function (view, arg) {
    const p = WSC.prompts.find(x => x.id === arg);
    if (p) return writingPrompt(view, p);
    if (arg === 'session') return writingSession(view);
    const F = A.live.wr || (A.live.wr = { tab: 'prompts', kind: 'all' });
    const drafts = WSC.prompts.filter(x => A.S.writing[x.id] && words(A.S.writing[x.id].draft) > 0);
    view.append(A.pageHead('Collaborative Writing', 'Learn to answer a prompt you have never seen', 'Read the prompt, plan against the clock, write, then compare your response with two model answers that take different routes. The aim is the method, not the model essays.'));
    view.append(h('section', { class: 'panel two format' },
      h('div', null, h('h2', null, 'What the official pages say'), h('ul', null, ['You are given three to four prompts from the six subject areas, from creative scenarios to persuasive arguments.', 'The team writes three of them, and each member answers a different one.', 'You first prepare with your teammates, without devices.', 'Then you write alone, and at the end you review one another\'s work.', 'How long each stage lasts is not stated on those pages.'].map(x => h('li', null, x))), h('p', { class: 'hint fine' }, 'Source: scholarscup.org/events, read on 4 December 2026.')),
      h('div', null, h('h2', null, 'This platform\'s practice settings'), h('ul', null, ['Default timers of 15 minutes to plan, 40 to write and 10 to review. Change them to match what your coach or round uses.', 'Prompts and model responses are written for practice. They are not past papers.', 'The timed set draws four prompts so you can practise choosing as well as writing.'].map(x => h('li', null, x))))));
    const host = h('div');
    view.append(A.tabs([['prompts', 'Prompts', WSC.prompts.length], ['guides', 'Skill guides', WSC.guides.filter(g => g.area === 'writing').length], ['drafts', 'My responses', drafts.length]], F.tab, (k) => { F.tab = k; A.keepScroll = true; A.render(); }), host);
    if (F.tab === 'guides') return host.append(A.guideList('writing'));
    if (F.tab === 'drafts') {
      if (!drafts.length) return host.append(h('div', { class: 'empty' }, h('p', null, 'Responses you write are saved here automatically.')));
      return host.append(h('div', { class: 'unit-list' }, drafts.map(x => { const w = A.S.writing[x.id]; return h('a', { class: 'unit-row', href: '#writing-' + x.id }, h('span', { class: 'unit-n' }, x.id.toUpperCase()), h('span', { class: 'unit-main' }, h('strong', { html: x.prompt }), h('span', { class: 'sub' }, words(w.draft) + ' words · edited ' + ago(w.ts))), h('span', { class: 'tag' }, x.kind)); })));
    }
    const kinds = h('div', { class: 'picks' }, [['all', 'All'], ['persuasive', 'Persuasive'], ['creative', 'Creative']].map(([k, label]) => h('button', { class: 'pick' + (F.kind === k ? ' on' : ''), type: 'button', onclick: () => { F.kind = k; A.keepScroll = true; A.render(); } }, label)));
    host.append(h('div', { class: 'toolbar' }, kinds, h('a', { class: 'btn primary', href: '#writing-session' }, 'Draw a timed set of four')));
    const rows = WSC.prompts.filter(x => F.kind === 'all' || x.kind === F.kind);
    host.append(rows.length ? h('div', { class: 'unit-list' }, rows.map(x => { const w = A.S.writing[x.id]; const n = w ? words(w.draft) : 0; return h('a', { class: 'unit-row', href: '#writing-' + x.id }, h('span', { class: 'unit-n' }, x.id.toUpperCase()), h('span', { class: 'unit-main' }, h('strong', { html: x.prompt }), h('span', { class: 'sub' }, x.kind + ' · ' + x.field.join(', '))), n ? h('span', { class: 'tag good' }, n + ' words') : w ? h('span', { class: 'tag' }, 'planned') : null); })) : h('div', { class: 'empty' }, h('p', null, 'No prompts are loaded yet.')));
  }, { title: 'Collaborative Writing' });

  function writingSession(view) {
    let Z = A.live.wrSession;
    if (!Z) { const creative = A.shuffle(WSC.prompts.filter(p => p.kind === 'creative')).slice(0, 1); const rest = A.shuffle(WSC.prompts.filter(p => !creative.includes(p))).sort((a, b) => (A.S.writing[a.id] ? 1 : 0) - (A.S.writing[b.id] ? 1 : 0)).slice(0, 4 - creative.length); Z = A.live.wrSession = { ids: A.shuffle(creative.concat(rest)).map(p => p.id) }; }
    view.append(A.pageHead('Collaborative Writing · timed set', 'Four prompts. Choose one.', 'In the real event your team shares the prompts out so that each of you writes a different one. Spend the first minutes deciding who is best placed for which, then plan together before anyone writes.'));
    view.append(h('div', { class: 'btn-row' }, flexTimer('Team planning', 15, [10, 15, 20])));
    view.append(h('div', { class: 'unit-list' }, Z.ids.map((id, i) => { const p = WSC.prompts.find(x => x.id === id); return h('a', { class: 'unit-row big', href: '#writing-' + id, onclick: () => { A.live.writingStep = 'plan'; } }, h('span', { class: 'unit-n' }, String(i + 1)), h('span', { class: 'unit-main' }, h('strong', { html: p.prompt }), h('span', { class: 'sub' }, p.kind)), h('span', { class: 'tag' }, 'Take this one')); })));
    view.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn', type: 'button', onclick: () => { A.live.wrSession = null; A.render(); } }, 'Draw four different prompts'), h('a', { class: 'btn ghost', href: '#writing' }, 'Back to all prompts')));
  }

  function writingPrompt(view, p) {
    const W = A.S.writing[p.id] || (A.S.writing[p.id] = { plan: {}, draft: '', self: {}, ts: Date.now() }); W.plan = W.plan || {}; W.self = W.self || {};
    const step = A.live.writingStep || 'read'; const host = h('div', { class: 'work' });
    view.append(h('header', { class: 'page-head' }, h('div', { class: 'kicker' }, h('a', { href: '#writing' }, 'Collaborative Writing'), ' · ' + p.id.toUpperCase() + ' · ' + p.kind), h('h1', { class: 'prompt-h', html: p.prompt }), A.chips(p.field, 'disc')),
      subnav('writing', [['read', '1  Read'], ['plan', '2  Plan'], ['write', '3  Write'], ['compare', '4  Compare']], step), host);
    const next = (k, label) => h('div', { class: 'run-foot' }, h('span'), h('button', { class: 'btn primary', type: 'button', onclick: () => { A.live.writingStep = k; A.render(); } }, label));
    if (step === 'read') {
      host.append(h('section', { class: 'panel' }, h('h2', null, 'Before you plan'),
        labelled('w-reading', 'In one or two sentences: what is this prompt really asking?', 'Name the tension or the choice inside it. Which words need defining?', field(W.plan, 'reading', 'writing', { id: 'w-reading', rows: '3' })),
        A.reveal('How we would read this prompt', () => h('div', { class: 'prose small', html: p.angle }))), next('plan', 'Go to planning'));
    } else if (step === 'plan') {
      host.append(h('div', { class: 'btn-row' }, flexTimer('Planning', 15, [5, 10, 15, 20])));
      const sec = h('section', { class: 'panel' }, h('h2', null, 'Plan'),
        labelled('w-thesis', p.kind === 'creative' ? 'The idea your piece will carry' : 'Thesis', p.kind === 'creative' ? 'What should a reader understand by the end that they did not at the start? Then: whose voice, what form, what moment?' : 'One sentence someone could disagree with.', field(W.plan, 'thesis', 'writing', { id: 'w-thesis', rows: '2' })),
        ['p1', 'p2', 'p3'].map((k, i) => labelled('w-' + k, p.kind === 'creative' ? 'Beat ' + (i + 1) : 'Point ' + (i + 1), i === 0 ? (p.kind === 'creative' ? 'What happens, and what does it show?' : 'Claim, then the evidence that carries it.') : null, field(W.plan, k, 'writing', { id: 'w-' + k, rows: '2' }))),
        labelled('w-counter', p.kind === 'creative' ? 'The turn or the ending' : 'The best objection, and your reply', null, field(W.plan, 'counter', 'writing', { id: 'w-counter', rows: '2' })));
      sec.append(A.reveal('Suggest evidence from the syllabus', () => h('ul', { class: 'ev' }, p.evidence.map(e => h('li', null, topicRef(e), h('span', { html: ' ' + e.text }))))));
      host.append(sec, next('write', 'Start writing'));
    } else if (step === 'write') {
      const count = h('strong'); const upd = (v) => { count.textContent = words(v) + ' words'; };
      const ta = field(W, 'draft', 'writing', { id: 'w-draft', rows: '18', class: 'draft', placeholder: 'Write your response here. It is saved as you type.', oninputx: upd }); upd(W.draft);
      const planBits = ['thesis', 'p1', 'p2', 'p3', 'counter'].map(k => W.plan[k]).filter(Boolean);
      host.append(h('div', { class: 'btn-row' }, flexTimer('Writing', 40, [20, 30, 40, 50, 60]), count),
        planBits.length ? h('details', { class: 'plan-peek' }, h('summary', null, 'My plan'), h('ol', null, planBits.map(x => h('li', { text: x })))) : null,
        h('label', { class: 'sr', for: 'w-draft' }, 'Your response'), ta, next('compare', 'Finished: review and compare'));
    } else {
      const checks = p.kind === 'creative'
        ? [['voice', 'The voice and form are clear in the first three lines.'], ['idea', 'The piece carries an idea, not just events.'], ['detail', 'I used at least two specific, accurate details from the syllabus.'], ['turn', 'Something changes between the start and the end.'], ['end', 'The ending lands without explaining itself.']]
        : [['thesis', 'My thesis is in the first paragraph and someone could disagree with it.'], ['para', 'Each paragraph makes one claim and says why it matters.'], ['evid', 'My evidence is specific and comes from at least two different fields.'], ['counter', 'I answered the strongest objection, not the weakest.'], ['end', 'My ending does more than repeat the introduction.']];
      host.append(h('div', { class: 'btn-row' }, flexTimer('Review', 10, [5, 10, 15])));
      host.append(h('section', { class: 'panel' }, h('h2', null, 'Check your own response first'), h('p', { class: 'hint' }, words(W.draft) ? 'Your response is ' + words(W.draft) + ' words.' : 'You have not written a response yet. The comparison is worth far more after you have.'),
        h('div', { class: 'checks' }, checks.map(([k, label]) => { const id = 'chk-' + k; const cb = h('input', { type: 'checkbox', id }); cb.checked = !!W.self[k]; cb.onchange = () => { W.self[k] = cb.checked; A.save('writing'); }; return h('label', { class: 'check', for: id }, cb, h('span', null, label)); })),
        W.draft ? A.reveal('Read my response again', () => h('div', { class: 'mine', text: W.draft })) : null,
        A.aiPanel('Ask Claude to comment on my response', () => words(W.draft) < 40 ? '' : 'You are coaching a student for the World Scholar\'s Cup Collaborative Writing event. Prompt: "' + strip(p.prompt) + '" (' + p.kind + '). Give concise, specific feedback on the response below under four short headings: Argument or idea, Structure, Evidence, One thing to change first. Quote the student\'s own phrases when you point at something. Do not rewrite the piece and do not give a numeric score. Plain text, no markdown symbols.\n\nRESPONSE:\n' + W.draft)));
      host.append(h('section', { class: 'panel' }, h('h2', null, 'Two model responses, two different routes'), h('p', { class: 'hint' }, 'Neither is the answer. Look at what each decides to argue, what it uses as evidence, and what it leaves out.'),
        p.approaches.map((a, i) => A.reveal('Approach ' + (i + 1) + ': ' + strip(a.label), () => [
          h('p', { class: 'thesis' }, h('span', { class: 'sub' }, 'Thesis'), h('span', { html: ' ' + a.thesis })),
          a.outline.length ? h('ol', { class: 'outline' }, a.outline.map(o => h('li', { html: o }))) : null,
          h('div', { class: 'model prose', html: a.model }),
          h('div', { class: 'callout' }, h('h3', { class: 'mini' }, 'Why it works, and where it is weak'), h('div', { class: 'prose small', html: a.analysis }))])),
        A.reveal('Syllabus evidence this prompt can draw on', () => h('ul', { class: 'ev' }, p.evidence.map(e => h('li', null, topicRef(e), h('span', { html: ' ' + e.text })))))));
      const i = WSC.prompts.indexOf(p); const nx = WSC.prompts[i + 1];
      host.append(h('nav', { class: 'prevnext' }, h('a', { href: '#writing' }, h('span', { class: 'sub' }, 'Back to'), 'All prompts'), nx ? h('a', { class: 'next', href: '#writing-' + nx.id, onclick: () => { A.live.writingStep = 'read'; } }, h('span', { class: 'sub' }, 'Next prompt'), h('span', { html: nx.prompt })) : h('span')));
    }
  }

  /* ================= Team Debate ================= */
  A.route('debate', function (view, arg) {
    const m = WSC.motions.find(x => x.id === arg);
    if (m) return debateMotion(view, m);
    const F = A.live.db || (A.live.db = { tab: 'motions', field: 'all' });
    const mine = WSC.motions.filter(x => A.S.debate[x.id]);
    view.append(A.pageHead('Team Debate', 'Be ready to argue either side', 'Pick a motion, take the side you are given, and build a case in fifteen minutes. Then drill rebuttals against the other side\'s best arguments before you look at the reference cases.'));
    view.append(h('section', { class: 'panel two format' },
      h('div', null, h('h2', null, 'What the official pages say'), h('ul', null, ['Each team debates three times, three against three, on motions across all the subjects.', 'You get 15 minutes to plan your team\'s arguments.', 'Each person speaks for up to 4 minutes.', 'After each debate you give the other team feedback on how to improve.', 'Winning teams then face other winners.', 'Teams have no access to devices or the internet.'].map(x => h('li', null, x))), h('p', { class: 'hint fine' }, 'Source: scholarscup.org/events and /faq, read on 4 December 2026.')),
      h('div', null, h('h2', null, 'This platform\'s practice material'), h('ul', null, ['Motions are written in the official “Resolved: That …” style from themes in the 2026 outline. They are predictions for practice, not released motions.', 'The reference cases show one strong way to run each side. Judges reward your reasoning, not agreement with ours.', 'Speaker roles in the case builder follow common practice; check your round\'s adjudicator guide.'].map(x => h('li', null, x))))));
    const host = h('div');
    view.append(A.tabs([['motions', 'Motions', WSC.motions.length], ['guides', 'Skill guides', WSC.guides.filter(g => g.area === 'debate').length], ['mine', 'My cases', mine.length]], F.tab, (k) => { F.tab = k; A.keepScroll = true; A.render(); }), host);
    if (F.tab === 'guides') return host.append(A.guideList('debate'));
    const row = (x) => { const d = A.S.debate[x.id]; return h('a', { class: 'unit-row', href: '#debate-' + x.id }, h('span', { class: 'unit-n' }, x.id.toUpperCase()), h('span', { class: 'unit-main' }, h('strong', { html: x.motion }), h('span', { class: 'sub' }, x.field.join(', '))), d && d.side ? h('span', { class: 'tag good' }, d.side === 'prop' ? 'Prop prepared' : 'Opp prepared') : null); };
    if (F.tab === 'mine') return host.append(mine.length ? h('div', { class: 'unit-list' }, mine.map(row)) : h('div', { class: 'empty' }, h('p', null, 'Cases you build are saved here automatically.')));
    const fields = Array.from(new Set(WSC.motions.flatMap(x => x.field))).sort();
    const sel = h('select', { id: 'dbField', 'aria-label': 'Filter motions by field', onchange: (e) => { F.field = e.target.value; A.keepScroll = true; A.render(); } }, h('option', { value: 'all' }, 'All fields'), fields.map(f => h('option', { value: f, selected: F.field === f }, f)));
    host.append(h('div', { class: 'toolbar' }, sel, h('button', { class: 'btn primary', type: 'button', onclick: () => { const pool = WSC.motions.filter(x => !A.S.debate[x.id]); const pickFrom = pool.length ? pool : WSC.motions; if (!pickFrom.length) return; const x = pickFrom[Math.floor(Math.random() * pickFrom.length)]; const D = A.S.debate[x.id] || (A.S.debate[x.id] = { reb: {} }); D.side = Math.random() < 0.5 ? 'prop' : 'opp'; D.ts = Date.now(); A.save('debate'); A.live.debateStep = 'prep'; A.go('debate-' + x.id); } }, 'Give me a motion and a side')));
    const rows = WSC.motions.filter(x => F.field === 'all' || x.field.includes(F.field));
    host.append(rows.length ? h('div', { class: 'unit-list' }, rows.map(row)) : h('div', { class: 'empty' }, h('p', null, 'No motions are loaded yet.')));
  }, { title: 'Team Debate' });

  const SIDE = { prop: 'Proposition', opp: 'Opposition' };
  const argCard = (a, i, side) => h('div', { class: 'arg ' + side }, h('div', { class: 'arg-k' }, SIDE[side] + ' ' + (i + 1)), h('p', { class: 'arg-claim', html: a.claim }), h('div', { class: 'prose small', html: a.reasoning }), a.evidence ? h('div', { class: 'arg-ev' }, h('span', { class: 'sub' }, 'Evidence'), h('div', { class: 'prose small', html: a.evidence })) : null);

  function debateMotion(view, m) {
    const D = A.S.debate[m.id] || (A.live.dbDraft && A.live.dbDraft.id === m.id ? A.live.dbDraft.d : (A.live.dbDraft = { id: m.id, d: { reb: {} } }).d);
    D.reb = D.reb || {};
    const commit = () => { if (!A.S.debate[m.id]) A.S.debate[m.id] = D; D.ts = Date.now(); A.save('debate'); };
    const step = A.live.debateStep || 'prep'; const host = h('div', { class: 'work' });
    view.append(h('header', { class: 'page-head' }, h('div', { class: 'kicker' }, h('a', { href: '#debate' }, 'Team Debate'), ' · ' + m.id.toUpperCase()), h('h1', { class: 'prompt-h', html: m.motion }), A.chips(m.field, 'disc'),
      m.topics.length ? h('div', { class: 'official-links' }, h('span', { class: 'sub' }, 'Units to draw on:'), m.topics.map(id => h('a', { href: '#learn-' + id }, A.topic(id).title))) : null),
      subnav('debate', [['prep', '1  Prepare a case'], ['drill', '2  Rebuttal drill'], ['ref', '3  Reference cases'], ['speak', '4  Speak']], step), host);

    const sideBar = () => { const mk = (k, label) => h('button', { class: 'pick' + (D.side === k ? ' on ' + k : ''), type: 'button', onclick: () => { D.side = k; commit(); A.keepScroll = true; A.render(); } }, label);
      return h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'Your side'), h('div', { class: 'picks' }, mk('prop', 'Proposition'), mk('opp', 'Opposition'), h('button', { class: 'pick', type: 'button', onclick: () => { D.side = Math.random() < 0.5 ? 'prop' : 'opp'; commit(); A.toast('You are ' + SIDE[D.side] + '.'); A.keepScroll = true; A.render(); } }, 'Toss a coin'))); };
    const f = (key, id, label, hint, rows) => { const el = h('textarea', { id, rows: String(rows || 3) }); el.value = D[key] || ''; let t; el.addEventListener('input', () => { D[key] = el.value; clearTimeout(t); t = setTimeout(commit, 500); }); return labelled(id, label, hint, el); };

    if (step === 'prep') {
      host.append(h('section', { class: 'panel' }, sideBar(), h('div', { class: 'btn-row' }, flexTimer('Preparation', 15, [15, 10, 5])),
        A.reveal('What this motion turns on', () => h('div', { class: 'prose small', html: m.context }))));
      host.append(h('section', { class: 'panel' }, h('h2', null, 'Build the case' + (D.side ? ' for ' + SIDE[D.side] : '')),
        f('def', 'd-def', 'Definitions and case line', 'Define the words that matter, then say in one sentence why your side wins.', 2),
        f('s1', 'd-s1', 'First speaker', 'Frame the debate and give your two strongest arguments: claim, why it is true, an example, why it matters.', 5),
        f('s2', 'd-s2', 'Second speaker', 'Answer their first speaker, rebuild what they attacked, add one new argument.', 5),
        f('s3', 'd-s3', 'Third speaker', 'No new arguments. Name the two or three points the debate came down to and say why you won each.', 4),
        f('antic', 'd-antic', 'What will the other side say?', 'Their best two arguments, and your answer to each.', 3),
        A.aiPanel('Ask Claude to stress-test my case', () => { const txt = ['def', 's1', 's2', 's3', 'antic'].map(k => D[k]).filter(Boolean).join('\n\n'); return words(txt) < 30 ? '' : 'You are a debate coach for the World Scholar\'s Cup Team Debate (three speakers a side, four-minute speeches). Motion: "' + strip(m.motion) + '". The student is on ' + SIDE[D.side || 'prop'] + '. Below is their prepared case. Reply in plain text under three short headings: Strongest point and why, The two attacks an opponent will make and how to answer each, The gap to fix first. Be specific and brief. Do not write speeches for them.\n\nCASE:\n' + txt; })),
        h('div', { class: 'run-foot' }, h('span'), h('button', { class: 'btn primary', type: 'button', onclick: () => { A.live.debateStep = 'drill'; A.render(); } }, 'Go to the rebuttal drill')));
    } else if (step === 'drill') {
      if (!D.side) { host.append(h('section', { class: 'panel' }, h('p', null, 'Choose a side first, so the drill can give you the other side\'s arguments.'), sideBar())); return; }
      const them = D.side === 'prop' ? 'opp' : 'prop'; const args = m[them]; const models = m.rebuttals.filter(r => r.side === D.side);
      host.append(h('section', { class: 'panel' }, h('p', { class: 'hint' }, 'You are ' + SIDE[D.side] + '. Below are ' + SIDE[them] + '\'s arguments at full strength. Answer each in under a minute: say what they claimed, where it breaks, and why that matters. Then compare.'), h('div', { class: 'btn-row' }, flexTimer('One rebuttal', 1, [1, 2]))));
      args.forEach((a, i) => { const key = them + i; const R = D.reb[key] || (D.reb[key] = {});
        const ta = h('textarea', { id: 'reb-' + key, rows: '4', placeholder: 'They say… but… therefore…' }); ta.value = R.text || ''; let t; ta.addEventListener('input', () => { R.text = ta.value; clearTimeout(t); t = setTimeout(commit, 500); });
        const rate = h('div', { class: 'picks' }, [['1', 'Missed it'], ['2', 'Partly answered'], ['3', 'Answered it']].map(([v, label]) => { const b = h('button', { class: 'pick' + (R.rate === v ? ' on' : ''), type: 'button', onclick: () => { R.rate = v; commit(); $$('.pick', rate).forEach(x => x.classList.remove('on')); b.classList.add('on'); } }, label); return b; }));
        host.append(h('section', { class: 'panel' }, argCard(a, i, them), h('label', { for: 'reb-' + key, class: 'fld-l' }, 'Your rebuttal'), ta, h('div', { class: 'filter' }, h('div', { class: 'filter-l' }, 'How did it go?'), rate))); });
      host.append(h('section', { class: 'panel' }, h('h2', null, 'Model rebuttals for ' + SIDE[D.side]), A.reveal('Show how we would answer them', () => models.map(r => h('div', { class: 'reb' }, h('p', { class: 'reb-against' }, h('span', { class: 'sub' }, 'They say'), h('span', { html: ' ' + r.against })), h('div', { class: 'prose small', html: r.response }))))),
        h('div', { class: 'run-foot' }, h('span'), h('button', { class: 'btn primary', type: 'button', onclick: () => { A.live.debateStep = 'ref'; A.render(); } }, 'See the reference cases')));
    } else if (step === 'ref') {
      host.append(h('p', { class: 'hint' }, 'One strong way to run each side. Read your own side for what you missed, then the other side for what you will face.'));
      host.append(h('section', { class: 'panel' }, h('h2', null, 'What this motion turns on'), h('div', { class: 'prose small', html: m.context })));
      host.append(h('div', { class: 'cases' }, h('section', { class: 'case prop' }, h('h2', null, 'Proposition'), m.prop.map((a, i) => argCard(a, i, 'prop'))), h('section', { class: 'case opp' }, h('h2', null, 'Opposition'), m.opp.map((a, i) => argCard(a, i, 'opp')))));
      const rebs = (side) => h('div', null, h('h3', { class: 'mini' }, SIDE[side] + ' answers'), m.rebuttals.filter(r => r.side === side).map(r => h('div', { class: 'reb' }, h('p', { class: 'reb-against' }, h('span', { class: 'sub' }, 'They say'), h('span', { html: ' ' + r.against })), h('div', { class: 'prose small', html: r.response }))));
      host.append(h('section', { class: 'panel two' }, rebs('prop'), rebs('opp')));
      host.append(h('section', { class: 'panel two' }, h('div', null, h('h2', null, 'What each side has to assume'), h('h3', { class: 'mini' }, 'Proposition'), h('div', { class: 'prose small', html: m.assumptions.prop }), h('h3', { class: 'mini' }, 'Opposition'), h('div', { class: 'prose small', html: m.assumptions.opp })),
        h('div', null, h('h2', null, 'Where each side is exposed'), h('h3', { class: 'mini' }, 'Proposition'), h('div', { class: 'prose small', html: m.weaknesses.prop }), h('h3', { class: 'mini' }, 'Opposition'), h('div', { class: 'prose small', html: m.weaknesses.opp }))));
      if (m.twist) host.append(h('section', { class: 'panel callout' }, h('h2', null, 'Less obvious lines'), h('div', { class: 'prose small', html: m.twist })));
    } else {
      host.append(h('section', { class: 'panel' }, h('h2', null, 'Deliver it'), h('p', { class: 'hint' }, 'Each person speaks for up to four minutes. Stand up, start the clock, and give one of your speeches aloud from your notes. Stop when the clock does.'),
        h('div', { class: 'btn-row' }, flexTimer('Speech', 4, [4], { warnAt: 30 })),
        ['def', 's1', 's2', 's3'].some(k => D[k]) ? h('div', { class: 'speech-notes' }, [['def', 'Case line'], ['s1', 'First speaker'], ['s2', 'Second speaker'], ['s3', 'Third speaker']].filter(([k]) => D[k]).map(([k, label]) => h('div', null, h('h3', { class: 'mini' }, label), h('p', { class: 'mine', text: D[k] })))) : h('p', { class: 'hint' }, 'Your notes from the case builder will appear here.')));
      host.append(h('section', { class: 'panel' }, h('h2', null, 'Feedback for the other team'), h('p', { class: 'hint' }, 'After each debate you tell the other team how to improve. Practise on your own speech or a teammate\'s.'),
        h('div', { class: 'checks' }, [['clear', 'Could I state their case line back to them in one sentence?'], ['best', 'Which single argument was hardest to answer, and why?'], ['miss', 'Which of our points did they leave standing?'], ['ev', 'Where would one concrete example have changed my mind?'], ['style', 'One habit of delivery to keep, one to change.']].map(([k, label]) => { const id = 'fb-' + k; return h('label', { class: 'check', for: id }, h('input', { type: 'checkbox', id }), h('span', null, label)); }))));
      const i = WSC.motions.indexOf(m); const nx = WSC.motions[i + 1];
      host.append(h('nav', { class: 'prevnext' }, h('a', { href: '#debate' }, h('span', { class: 'sub' }, 'Back to'), 'All motions'), nx ? h('a', { class: 'next', href: '#debate-' + nx.id, onclick: () => { A.live.debateStep = 'prep'; } }, h('span', { class: 'sub' }, 'Next motion'), h('span', { html: nx.motion })) : h('span')));
    }
  }
})();
