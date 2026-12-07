/* Core: helpers, saved state, router, shell, search, timers.
   Content strings in WSC.* are HTML produced and escaped by tools/build.mjs.
   Anything typed by the user is only ever set through .value / textContent. */
(function () {
  'use strict';
  const A = window.APP = { live: {} };
  const WSC = window.WSC = window.WSC || {};
  WSC.sections = WSC.sections || []; WSC.topics = WSC.topics || {}; WSC.questions = WSC.questions || [];
  WSC.prompts = WSC.prompts || []; WSC.motions = WSC.motions || []; WSC.guides = WSC.guides || []; WSC.meta = WSC.meta || { counts: {} };

  /* ---------- helpers ---------- */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'value') el.value = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const strip = (html) => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  const fold = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const clock = (sec) => { sec = Math.max(0, Math.round(sec)); const m = Math.floor(sec / 60), s = sec % 60; return (m >= 60 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const day = 86400000;
  const ago = (ts) => { if (!ts) return 'never'; const d = Date.now() - ts; if (d < 60000) return 'just now'; if (d < 3600000) return Math.floor(d / 60000) + ' min ago'; if (d < day) return Math.floor(d / 3600000) + ' h ago'; const n = Math.floor(d / day); return n === 1 ? 'yesterday' : n + ' days ago'; };
  const words = (s) => (String(s || '').trim().match(/\S+/g) || []).length;
  Object.assign(A, { h, $, $$, strip, fold, clock, pct, shuffle, ago, words });

  const secById = {}; WSC.sections.forEach(s => secById[s.id] = s);
  const TOPIC_ORDER = WSC.sections.flatMap(s => s.topics);
  A.sec = (id) => secById[id];
  A.topic = (id) => WSC.topics[id];
  A.topicOrder = TOPIC_ORDER;
  const qById = {}; WSC.questions.forEach(q => qById[q.id] = q);
  A.q = (id) => qById[id];
  const qByTopic = {}; WSC.questions.forEach(q => (qByTopic[q.topic] = qByTopic[q.topic] || []).push(q));
  A.topicQuestions = (id) => qByTopic[id] || [];
  A.TYPES = { fact: 'Recall', concept: 'Understanding', interpret: 'Interpretation', connect: 'Connection' };
  A.DIFF = { 1: 'Straightforward', 2: 'Needs thought', 3: 'Hard' };

  /* ---------- saved state ---------- */
  const KEY = 'wsc2026.v1';
  const blank = () => ({ v: 1, topics: {}, q: {}, qb: {}, sessions: [], guides: {}, last: {}, prefs: {}, writing: {}, debate: {}, cu: { progress: 0, writing: 0, debate: 0 } });
  const CHUNKS = { progress: ['topics', 'q', 'qb', 'sessions', 'guides', 'last', 'prefs'], writing: ['writing'], debate: ['debate'] };
  let S = blank(); let storageOk = true;
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) { storageOk = false; }
  S.cu = Object.assign({ progress: 0, writing: 0, debate: 0 }, S.cu);
  A.S = S;
  let saveTimer = null; const dirty = new Set();
  function flushLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; } catch (e) { storageOk = false; } }
  A.save = function (chunk) {
    chunk = chunk || 'progress'; S.cu[chunk] = Date.now(); dirty.add(chunk);
    clearTimeout(saveTimer); saveTimer = setTimeout(() => { flushLocal(); cloudPush(); paintSaveState(); }, 500);
  };
  window.addEventListener('pagehide', flushLocal);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flushLocal(); });

  /* optional account sync (only when the page is opened as a Claude artifact) */
  const cloud = { db: null, uid: null, state: 'local', busy: false };
  A.cloud = cloud;
  const cloudDoc = (chunk) => cloud.db.doc('data/users/' + cloud.uid + '/' + chunk);
  const pick = (chunk) => { const o = {}; CHUNKS[chunk].forEach(k => o[k] = S[k]); return o; };
  async function cloudPush() {
    if (!cloud.db || !cloud.uid || cloud.busy || !dirty.size) return;
    cloud.busy = true;
    try {
      for (const chunk of Array.from(dirty)) { dirty.delete(chunk); await cloudDoc(chunk).set({ u: S.cu[chunk], s: JSON.stringify(pick(chunk)) }); }
      cloud.state = 'synced';
    } catch (e) { cloud.state = (e && e.code === 'invalid_argument') ? 'local' : 'error'; if (cloud.state === 'local') cloud.db = null; }
    cloud.busy = false; paintSaveState();
    if (dirty.size) cloudPush();
  }
  async function cloudInit() {
    if (!window.claude || typeof window.claude.use !== 'function') return;
    try {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      const uid = user ? await user.id() : null;
      if (!db || !uid) return;
      cloud.db = db; cloud.uid = uid; let adopted = false;
      for (const chunk of Object.keys(CHUNKS)) {
        const snap = await cloudDoc(chunk).get();
        const data = snap.exists ? snap.data() : null;
        if (data && data.u > (S.cu[chunk] || 0) && typeof data.s === 'string') {
          try { const remote = JSON.parse(data.s); CHUNKS[chunk].forEach(k => { if (remote[k] != null) S[k] = remote[k]; }); S.cu[chunk] = data.u; adopted = true; } catch (e) { /* keep local */ }
        } else if ((S.cu[chunk] || 0) > ((data && data.u) || 0)) dirty.add(chunk);
      }
      cloud.state = 'synced';
      if (adopted) { flushLocal(); A.render(); A.toast('Loaded your saved progress from your account.'); }
      cloudPush(); paintSaveState();
    } catch (e) { /* stay local */ }
  }
  A.cloudInit = cloudInit;

  /* topic state: s = 0 untouched, 1 opened, 2 studied */
  const T = (id) => S.topics[id] || (S.topics[id] = { s: 0 });
  A.topicState = (id) => (S.topics[id] && S.topics[id].s) || 0;
  A.topicRec = (id) => S.topics[id] || {};
  A.openTopic = (id) => { const t = T(id); if (!t.s) t.s = 1; t.t = Date.now(); S.last.topic = id; A.save(); };
  A.setStudied = (id, on) => { const t = T(id); t.s = on ? 2 : 1; t.d = on ? Date.now() : undefined; A.save(); paintFoot(); };
  A.toggleMark = (id) => { const t = T(id); t.b = t.b ? 0 : 1; A.save(); return !!t.b; };
  A.setNote = (id, text) => { const t = T(id); t.n = text; A.save(); };
  A.qStat = (id) => { const r = S.q[id]; return r ? { seen: r[0], right: r[1], ts: r[2], lastOk: !!r[3], streak: r[4] || 0 } : { seen: 0, right: 0, ts: 0, lastOk: false, streak: 0 }; };
  A.recordAnswer = (qid, ok) => { const r = S.q[qid] || (S.q[qid] = [0, 0, 0, 0, 0]); r[0]++; if (ok) r[1]++; r[2] = Date.now(); r[3] = ok ? 1 : 0; r[4] = ok ? (r[4] || 0) + 1 : 0; A.save(); };
  A.toggleQMark = (qid) => { if (S.qb[qid]) delete S.qb[qid]; else S.qb[qid] = 1; A.save(); return !!S.qb[qid]; };
  A.addSession = (o) => { o.ts = Date.now(); S.sessions.push(o); if (S.sessions.length > 150) S.sessions.splice(0, S.sessions.length - 150); A.save(); };
  A.mistakes = () => WSC.questions.filter(q => { const r = S.q[q.id]; return r && !r[3]; });
  A.exportData = () => JSON.stringify(S);
  A.importData = (text) => { const o = JSON.parse(text); if (!o || o.v !== 1 || typeof o.topics !== 'object') throw new Error('Not a progress file from this platform.'); Object.keys(S).forEach(k => delete S[k]); Object.assign(S, blank(), o); Object.keys(CHUNKS).forEach(c => A.save(c)); };
  A.resetData = () => { Object.keys(S).forEach(k => delete S[k]); Object.assign(S, blank()); Object.keys(CHUNKS).forEach(c => A.save(c)); };

  /* ---------- toast ---------- */
  let toastTimer;
  A.toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3200); };

  /* ---------- timers ---------- */
  A.Countdown = function (seconds, onTick, onEnd) {
    let total = seconds, end = 0, left = seconds, id = null, done = false;
    const tick = () => { left = Math.max(0, (end - Date.now()) / 1000); onTick && onTick(left, total); if (left <= 0) { stop(); if (!done) { done = true; onEnd && onEnd(); } } };
    const stop = () => { clearInterval(id); id = null; };
    return {
      start() { if (id || left <= 0) return; done = false; end = Date.now() + left * 1000; id = setInterval(tick, 250); tick(); },
      pause() { if (!id) return; left = Math.max(0, (end - Date.now()) / 1000); stop(); onTick && onTick(left, total); },
      reset(sec) { stop(); total = left = sec == null ? total : sec; done = false; onTick && onTick(left, total); },
      running: () => !!id, left: () => id ? Math.max(0, (end - Date.now()) / 1000) : left, total: () => total, stop,
    };
  };
  /* a small reusable timer widget */
  A.timerWidget = function (label, seconds, opts) {
    opts = opts || {};
    const face = h('span', { class: 'timer-face' }, clock(seconds));
    const btn = h('button', { class: 'btn small', type: 'button' }, 'Start');
    const rst = h('button', { class: 'btn small ghost', type: 'button' }, 'Reset');
    const bar = h('span', { class: 'timer-bar' }, h('i'));
    const el = h('div', { class: 'timer' }, h('span', { class: 'timer-label' }, label), face, bar, btn, rst);
    const cd = A.Countdown(seconds, (left, total) => {
      face.textContent = clock(left); bar.firstChild.style.width = (100 * (1 - left / total)) + '%';
      el.classList.toggle('warn', left <= (opts.warnAt || 60) && left > 0); el.classList.toggle('over', left <= 0);
    }, () => { btn.textContent = 'Start'; A.toast(label + ': time is up.'); opts.onEnd && opts.onEnd(); });
    btn.onclick = () => { if (cd.running()) { cd.pause(); btn.textContent = 'Resume'; } else { if (cd.left() <= 0) cd.reset(); cd.start(); btn.textContent = 'Pause'; opts.onStart && opts.onStart(); } };
    rst.onclick = () => { cd.reset(); btn.textContent = 'Start'; };
    A.onLeave(() => cd.stop());
    return { el, cd };
  };

  /* ---------- router ---------- */
  const routes = {}; let leaveFns = [];
  A.route = (name, fn, meta) => { routes[name] = Object.assign({ fn }, meta || {}); };
  A.onLeave = (fn) => leaveFns.push(fn);
  function parse() {
    let raw = ''; try { raw = decodeURIComponent(location.hash.slice(1)); } catch (e) { raw = ''; }
    raw = raw.replace(/[^A-Za-z0-9-]/g, '') || 'dashboard';
    const i = raw.indexOf('-'); const name = i < 0 ? raw : raw.slice(0, i); const arg = i < 0 ? '' : raw.slice(i + 1);
    return routes[name] ? { name, arg } : { name: 'dashboard', arg: '' };
  }
  A.render = function () {
    const r = parse(); const route = routes[r.name];
    leaveFns.forEach(fn => { try { fn(); } catch (e) { /* ignore */ } }); leaveFns = [];
    const view = $('#view'); view.innerHTML = ''; view.className = 'view view-' + r.name;
    document.body.classList.remove('nav-open');
    const navKey = route.nav || r.name;
    $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.key === navKey));
    $('#topTitle').textContent = route.title || '';
    try { route.fn(view, r.arg); } catch (e) { console.error(e); view.append(h('div', { class: 'empty' }, h('h2', null, 'This view could not be shown'), h('p', null, String(e && e.message || e)))); }
    if (A.pendingAnchor) { const el = document.getElementById(A.pendingAnchor); A.pendingAnchor = null; if (el) { el.scrollIntoView({ block: 'start' }); el.classList.add('flash'); return; } }
    if (!A.keepScroll) { view.scrollTop = 0; window.scrollTo(0, 0); } A.keepScroll = false;
  };
  A.go = (hash) => { if (location.hash === '#' + hash) A.render(); else location.hash = hash; };
  window.addEventListener('hashchange', A.render);

  /* ---------- shell ---------- */
  const NAV = [
    ['Study', [['dashboard', 'Dashboard'], ['syllabus', 'Syllabus map'], ['learn', 'Learn'], ['review', 'Review']]],
    ['Practise', [['bank', 'Question bank'], ['challenge', "Scholar's Challenge"], ['bowl', "Scholar's Bowl"]]],
    ['Compose', [['writing', 'Collaborative Writing'], ['debate', 'Team Debate']]],
  ];
  A.EVENT = { name: 'Tokyo-Yokohama Global Round', date: new Date(2026, 11, 11), end: new Date(2026, 11, 15), place: 'Pacifico Yokohama' };
  function paintNav() {
    const nav = $('#nav'); nav.innerHTML = '';
    NAV.forEach(([group, items]) => {
      nav.append(h('div', { class: 'nav-group' }, group));
      items.forEach(([key, label]) => nav.append(h('a', { href: '#' + key, 'data-key': key }, label)));
    });
  }
  function paintFoot() {
    const foot = $('#sideFoot'); if (!foot) return; foot.innerHTML = '';
    const total = TOPIC_ORDER.length; const done = TOPIC_ORDER.filter(id => A.topicState(id) === 2).length;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const n = Math.round((A.EVENT.date - today) / day);
    const when = n > 1 ? n + ' days to go' : n === 1 ? 'starts tomorrow' : n === 0 ? 'starts today' : (today <= A.EVENT.end ? 'in progress' : 'finished');
    foot.append(
      h('div', { class: 'foot-block' }, h('div', { class: 'foot-k' }, 'Global Round'), h('div', { class: 'foot-v' }, 'Yokohama, 11 to 15 Dec'), h('div', { class: 'foot-n' }, when)),
      h('div', { class: 'foot-block' }, h('div', { class: 'foot-k' }, 'Units studied'), h('div', { class: 'foot-v' }, done + ' of ' + total), h('div', { class: 'meter' }, h('i', { style: 'width:' + pct(done, total) + '%' }))),
      h('div', { class: 'foot-save', id: 'saveState' })
    );
    paintSaveState();
  }
  function paintSaveState() {
    const el = $('#saveState'); if (!el) return;
    el.textContent = cloud.state === 'synced' ? 'Progress saved to your account' : !storageOk ? 'This browser is blocking storage: progress will not be kept' : 'Progress saved in this browser';
    el.classList.toggle('bad', !storageOk && cloud.state !== 'synced');
  }
  A.paintFoot = paintFoot;

  /* ---------- search ---------- */
  let index = null;
  function buildIndex() {
    index = [];
    for (const sec of WSC.sections) index.push({ kind: 'Outline sections', title: sec.num + '. ' + sec.title, sub: sec.topics.length + ' study units', hash: 'learn-' + sec.id, hi: fold(sec.title), lo: '' });
    for (const id of TOPIC_ORDER) {
      const t = WSC.topics[id]; if (!t) continue; const sec = secById[t.sec];
      index.push({ kind: 'Study units', title: t.title, sub: sec.num + '. ' + sec.title, hash: 'learn-' + id, hi: fold(t.title + ' ' + (t.items || []).join(' ')), lo: fold(strip(t.html || '') + ' ' + (t.terms || []).map(x => strip(x[0]) + ' ' + strip(x[1])).join(' ')), raw: strip(t.html || '') });
      const re = /<h4 id="([^"]+)">(.*?)<\/h4>/g; let m;
      while ((m = re.exec(t.html || ''))) index.push({ kind: 'Works, people and terms', title: strip(m[2]), sub: t.title, hash: 'learn-' + id, anchor: m[1], hi: fold(strip(m[2])), lo: '' });
      (t.terms || []).forEach(x => index.push({ kind: 'Works, people and terms', title: strip(x[0]), sub: strip(x[1]).slice(0, 110), hash: 'learn-' + id, hi: fold(strip(x[0])), lo: '' }));
    }
    WSC.prompts.forEach(p => index.push({ kind: 'Writing prompts', title: strip(p.prompt), sub: p.kind, hash: 'writing-' + p.id, hi: fold(strip(p.prompt)), lo: '' }));
    WSC.motions.forEach(m => index.push({ kind: 'Debate motions', title: strip(m.motion), sub: (m.field || []).join(', '), hash: 'debate-' + m.id, hi: fold(strip(m.motion)), lo: fold(strip(m.context)) }));
    WSC.guides.forEach(g => index.push({ kind: 'Skill guides', title: strip(g.title), sub: strip(g.summary), hash: 'guide-' + g.id, hi: fold(strip(g.title)), lo: fold(strip(g.html)) }));
  }
  function search(qraw) {
    if (!index) buildIndex();
    const toks = fold(qraw).split(/\s+/).filter(x => x.length > 1); if (!toks.length) return null;
    const groups = {};
    for (const e of index) {
      let score = 0;
      for (const t of toks) { if (e.hi.includes(t)) score += 10; else if (e.lo && e.lo.includes(t)) score += 1; else { score = 0; break; } }
      if (score) (groups[e.kind] = groups[e.kind] || []).push({ e, score });
    }
    const qs = WSC.questions.filter(q => { const s = fold(strip(q.q) + ' ' + q.o.map(strip).join(' ')); return toks.every(t => s.includes(t)); });
    return { groups, qs, toks };
  }
  function snippet(raw, toks) {
    const f = fold(raw); let at = -1; for (const t of toks) { at = f.indexOf(t); if (at >= 0) break; }
    if (at < 0) return ''; const a = Math.max(0, at - 50); return (a ? '…' : '') + raw.slice(a, at + 110) + '…';
  }
  function paintSearch() {
    const input = $('#searchInput'), panel = $('#searchPanel'); const q = input.value.trim();
    panel.innerHTML = ''; if (q.length < 2) { panel.hidden = true; return; }
    const res = search(q); if (!res) { panel.hidden = true; return; }
    const order = ['Outline sections', 'Study units', 'Works, people and terms', 'Writing prompts', 'Debate motions', 'Skill guides']; let any = false;
    for (const kind of order) {
      const rows = (res.groups[kind] || []).sort((a, b) => b.score - a.score).slice(0, kind === 'Study units' ? 7 : 5); if (!rows.length) continue; any = true;
      panel.append(h('div', { class: 'sp-group' }, kind));
      rows.forEach(({ e, score }) => panel.append(h('a', { class: 'sp-row', href: '#' + e.hash, onclick: () => { if (e.anchor) A.pendingAnchor = e.anchor; closeSearch(); } },
        h('span', { class: 'sp-title' }, e.title), h('span', { class: 'sp-sub' }, score < 10 && e.raw ? snippet(e.raw, res.toks) : e.sub))));
    }
    if (res.qs.length) {
      any = true; panel.append(h('div', { class: 'sp-group' }, 'Questions'));
      panel.append(h('a', { class: 'sp-row', href: '#bank-run', onclick: () => { A.live.pendingQuiz = { ids: res.qs.slice(0, 40).map(x => x.id), label: 'Search: ' + q }; closeSearch(); } },
        h('span', { class: 'sp-title' }, res.qs.length + (res.qs.length === 1 ? ' question mentions' : ' questions mention') + ' this'), h('span', { class: 'sp-sub' }, 'Practise them now')));
    }
    if (!any) panel.append(h('div', { class: 'sp-none' }, 'Nothing matches “' + q + '”. Try a name, a work, or a term from the outline.'));
    panel.hidden = false;
  }
  function closeSearch() { $('#searchPanel').hidden = true; $('#searchInput').blur(); }
  function initSearch() {
    const input = $('#searchInput'); let t;
    input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(paintSearch, 120); });
    input.addEventListener('focus', paintSearch);
    input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { input.value = ''; closeSearch(); } if (e.key === 'Enter') { const first = $('#searchPanel a'); if (first) first.click(); } });
    document.addEventListener('click', (e) => { if (!e.target.closest('#searchBox')) $('#searchPanel').hidden = true; });
    document.addEventListener('keydown', (e) => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); } });
  }

  /* ---------- optional feedback from Claude (artifact only) ---------- */
  A.ai = { fn: null };
  function aiInit() { if (!window.claude || typeof window.claude.use !== 'function') return; window.claude.use('sample').then(fn => { if (fn) { A.ai.fn = fn; $$('.ai-slot').forEach(s => s.hidden = false); } }).catch(() => { }); }
  A.aiPanel = function (label, buildPrompt) {
    const out = h('div', { class: 'ai-out', hidden: true });
    const btn = h('button', { class: 'btn', type: 'button' }, label);
    const wrap = h('div', { class: 'ai-slot', hidden: !A.ai.fn }, h('div', { class: 'ai-head' }, btn, h('span', { class: 'hint' }, 'Sends your text to Claude for comments. Treat them as one reader\'s view, not a judge\'s score.')), out);
    btn.onclick = async () => {
      const prompt = buildPrompt(); if (!prompt) { A.toast('Write something first.'); return; }
      btn.disabled = true; out.hidden = false; out.textContent = 'Reading…';
      try { const r = await A.ai.fn(prompt, { onText: ({ text }) => { out.textContent = text; }, modelTier: 'default', cache: false }); out.textContent = r.text; }
      catch (e) { out.textContent = e && e.code === 'rate_limited' ? 'Too many requests just now. Try again in a minute.' : 'Feedback is not available in this view.'; if (e && e.code === 'not_granted') wrap.hidden = true; }
      btn.disabled = false;
    };
    return wrap;
  };

  /* ---------- small shared UI ---------- */
  A.statusDot = (state) => h('span', { class: 'dot s' + state, title: ['Not started', 'In progress', 'Studied'][state] });
  A.chips = (arr, cls) => h('div', { class: 'chips' }, (arr || []).map(x => h('span', { class: 'chip ' + (cls || '') }, x)));
  A.tabs = function (items, current, onPick) {
    return h('div', { class: 'tabs', role: 'tablist' }, items.map(([key, label, count]) => h('button', { type: 'button', role: 'tab', class: 'tab' + (key === current ? ' on' : ''), 'aria-selected': key === current ? 'true' : 'false', onclick: () => onPick(key) }, label, count != null ? h('span', { class: 'tab-n' }, count) : null)));
  };
  A.pageHead = (kicker, title, lede) => h('header', { class: 'page-head' }, kicker ? h('div', { class: 'kicker' }, kicker) : null, h('h1', null, title), lede ? h('p', { class: 'lede' }, lede) : null);
  A.shield = (num) => h('span', { class: 'shield' }, String(num).padStart(2, '0'));
  A.reveal = function (label, build, open) {
    const body = h('div', { class: 'reveal-body', hidden: !open }); let built = false;
    const btn = h('button', { class: 'reveal-btn', type: 'button', 'aria-expanded': open ? 'true' : 'false' }, label);
    const fill = () => { if (!built) { built = true; const c = build(); (Array.isArray(c) ? c : [c]).forEach(x => x && body.append(x)); } };
    if (open) fill();
    btn.onclick = () => { fill(); body.hidden = !body.hidden; btn.setAttribute('aria-expanded', body.hidden ? 'false' : 'true'); };
    return h('div', { class: 'reveal' }, btn, body);
  };

  A.start = function () {
    paintNav(); paintFoot(); initSearch();
    $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
    A.render(); cloudInit(); aiInit();
  };
})();
