/* Listen: read a page aloud from any paragraph.
   Two voices: the browser's own speech (free, no account) or ElevenLabs (the user's own API key).
   The key and voice settings live in this browser only (localStorage), never in synced progress.
   Audio fetched from ElevenLabs is kept in IndexedDB so hearing a paragraph again costs no credits. */
(function () {
  'use strict';
  const A = window.APP, { h, $, $$ } = A;
  const API = 'https://api.elevenlabs.io';
  const PKEY = 'wsc2026.listen';
  const MODELS = [
    ['eleven_flash_v2_5', 'Flash v2.5: fast, half the credits per character'],
    ['eleven_multilingual_v2', 'Multilingual v2: richer, full price'],
    ['eleven_v4', 'Eleven v4: most expressive, full price'],
  ];
  const RATES = [0.75, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2];

  /* ---------- settings ---------- */
  const P = Object.assign({ engine: 'browser', rate: 1, bvoice: '', key: '', voice: '', voices: [], model: 'eleven_flash_v2_5' }, readPrefs());
  function readPrefs() { try { return JSON.parse(localStorage.getItem(PKEY) || '{}') || {}; } catch (e) { return {}; } }
  function savePrefs() { try { localStorage.setItem(PKEY, JSON.stringify(P)); } catch (e) { /* private mode */ } }

  /* ---------- which parts of a page are read ---------- */
  const SEL = [
    '.page-head h1', '.page-head .lede', '.official h2', '.official > p',
    '.prose p', '.prose li', '.prose h2', '.prose h3', '.prose h4', '.prose blockquote', '.prose dt', '.prose dd', '.prose td',
    '.block > h2', '.terms dt', '.terms dd', '.conn p', '.discuss li',
    '.panel > h2', '.arg-claim', '.reb-against',
  ].join(',');
  const SKIP = '.qcard, .sources, .toc, .prevnext, .btn-row, .chips, .ai-slot, .timer, [hidden], .say-bar';
  let blocks = [];
  const textOf = (el) => (el.textContent || '').replace(/\s+/g, ' ').trim();
  function usable(el) {
    if (el.closest(SKIP)) return false;
    if (el.matches('.block > h2, .panel > h2') && el.parentElement.querySelector('.qcard, .sources, textarea')) return false;
    return textOf(el).length > 1;
  }
  function scan() {
    const view = $('#view');
    const has = !!view.querySelector('.prose');
    if (!has) { blocks = []; openBtn.hidden = !open; return; }
    const set = new Set($$(SEL, view).filter(usable));
    blocks = Array.from(set).filter(el => { for (let p = el.parentElement; p && p !== view; p = p.parentElement) if (set.has(p)) return false; return true; });
    blocks.forEach(el => {
      if (el.classList.contains('say')) return;
      el.classList.add('say');
      el.prepend(h('button', { class: 'say-btn', type: 'button', 'aria-label': 'Read aloud from here', title: 'Read aloud from here', onclick: (e) => { e.preventDefault(); e.stopPropagation(); startAt(el); } }));
    });
    openBtn.hidden = blocks.length < 2 && !open;
  }

  /* ---------- player state ---------- */
  let idx = 0, playing = false, open = false, run = 0;
  let status = '', statusBad = false, fixAction = null;

  function startAt(el) { scan(); const i = blocks.indexOf(el); if (i < 0) return; show(); playFrom(i); }
  function playFrom(i, keepPart) {
    halt(); if (!blocks.length) return;
    idx = Math.max(0, Math.min(i, blocks.length - 1)); if (!keepPart) bPart = 0;
    playing = true; const my = ++run; setStatus(''); mark(true); paint();
    setTimeout(() => { if (my === run) speakBlock(my); }, 60);
  }
  function speakBlock(my) {
    if (my !== run) return;
    const el = blocks[idx]; if (!el || !el.isConnected) { finish(); return; }
    const text = textOf(el); if (!text) { advance(my); return; }
    (P.engine === 'eleven' ? elevenSpeak : browserSpeak)(text, my, () => advance(my), (msg, fix) => fail(msg, fix, my));
  }
  function advance(my) {
    if (my !== run) return;
    bPart = 0; idx++;
    if (idx >= blocks.length) { finish(); return; }
    mark(true); paint(); speakBlock(my);
  }
  function finish() { playing = false; run++; idx = Math.max(0, blocks.length - 1); setStatus('Finished this page.'); paint(); }
  function fail(msg, fix, my) { if (my != null && my !== run) return; halt(); playing = false; setStatus(msg, true, fix); paint(); }
  function pause() {
    if (P.engine === 'eleven' && audio && !audio.paused && audio.src) { audio.pause(); playing = false; elPaused = true; paint(); return; }
    halt(); playing = false; paint();
  }
  function resume() {
    if (P.engine === 'eleven' && elPaused && audio.src) { elPaused = false; playing = true; audio.play().catch(() => fail('The browser blocked playback. Press play again.')); paint(); return; }
    playFrom(idx, true);
  }
  function halt() {
    run++; elPaused = false;
    if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
    if (audio) { audio.pause(); audio.onended = audio.onerror = null; if (audio.src) { URL.revokeObjectURL(audio.src); audio.removeAttribute('src'); } }
  }
  function mark(scroll) {
    $$('.say-on').forEach(x => x.classList.remove('say-on'));
    const el = blocks[idx]; if (!el) return; el.classList.add('say-on');
    if (!scroll) return;
    const r = el.getBoundingClientRect(); const top = 70, bottom = window.innerHeight - (bar.offsetHeight || 0) - 12;
    if (r.top < top || r.bottom > bottom) el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  /* ---------- browser voice ---------- */
  let bPart = 0, utter = null;
  function splitText(text, max) {
    const out = []; let cur = '';
    const sentences = text.match(/[^.!?;:]+[.!?;:]*["”’)\]]*\s*/g) || [text];
    for (let s of sentences) {
      while (s.length > max) { let cut = s.lastIndexOf(', ', max); if (cut < max / 2) cut = s.lastIndexOf(' ', max); if (cut < 1) cut = max; if (cur) { out.push(cur.trim()); cur = ''; } out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1); }
      if ((cur + s).length > max && cur) { out.push(cur.trim()); cur = ''; }
      cur += s;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function browserVoices() { return 'speechSynthesis' in window ? speechSynthesis.getVoices() : []; }
  function bestVoice() {
    const vs = browserVoices(); if (!vs.length) return null;
    if (P.bvoice) { const v = vs.find(x => x.name === P.bvoice); if (v) return v; }
    const en = vs.filter(v => /^en/i.test(v.lang));
    const rank = (v) => (/natural|neural/i.test(v.name) ? 0 : /online|google/i.test(v.name) ? 1 : 2) + (/en-GB/i.test(v.lang) ? 0 : 0.5);
    return en.slice().sort((a, b) => rank(a) - rank(b))[0] || vs[0];
  }
  function browserSpeak(text, my, done, failCb) {
    if (!('speechSynthesis' in window)) { failCb('This browser cannot read aloud. Try Chrome, Edge or Safari, or switch to ElevenLabs.', 'settings'); return; }
    const parts = splitText(text, 220); const voice = bestVoice();
    setStatus(voice ? 'Browser voice: ' + voice.name : 'Browser voice');
    const next = () => {
      if (my !== run) return;
      if (bPart >= parts.length) { done(); return; }
      const u = new SpeechSynthesisUtterance(parts[bPart]); utter = u;
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en';
      u.rate = P.rate;
      u.onend = () => { if (my !== run) return; bPart++; next(); };
      u.onerror = (e) => { if (my !== run || e.error === 'interrupted' || e.error === 'canceled') return; failCb('The browser voice stopped (' + e.error + '). Press play to try again.'); };
      speechSynthesis.speak(u);
    };
    next();
  }

  /* ---------- ElevenLabs ---------- */
  const audio = new Audio(); let elPaused = false;
  const mem = new Map(), inflight = new Map();
  const clipKey = (text) => P.voice + '|' + P.model + '|' + text;
  function apiError(status, body) {
    let d = {}; try { d = JSON.parse(body).detail || {}; } catch (e) { /* not json */ }
    const msg = typeof d === 'string' ? d : (d.message || '');
    const code = typeof d === 'object' ? (d.status || d.code || '') : '';
    if (status === 402 || /quota|credit/i.test(code + ' ' + msg)) return { message: 'Your ElevenLabs credits have run out for now. Switch to the browser voice or wait for your credits to renew.', fix: 'browser' };
    if (status === 401 && /permission/i.test(code + msg)) return { message: 'This ElevenLabs key is not allowed to do that: ' + (msg || code) + '. Give it Text to Speech access (and Voices read access to list voices).', fix: 'settings' };
    if (status === 401) return { message: 'ElevenLabs did not accept this API key. Check it in voice settings.', fix: 'settings' };
    if (status === 429) return { message: 'ElevenLabs is busy or your plan\'s request limit was reached. Wait a moment and press play.' };
    return { message: 'ElevenLabs returned an error (' + status + ')' + (msg ? ': ' + msg : '.'), fix: /voice/i.test(msg) ? 'settings' : null };
  }
  async function call(path, opts) {
    let r;
    try { r = await fetch(API + path, opts); }
    catch (e) { const err = new Error(window.claude ? 'Could not reach ElevenLabs. Inside the Claude app outside connections may be blocked: use the website version for ElevenLabs, or the browser voice here.' : 'Could not reach ElevenLabs. Check your internet connection.'); err.fix = 'browser'; throw err; }
    if (!r.ok) { const e = apiError(r.status, await r.text()); const err = new Error(e.message); err.fix = e.fix; throw err; }
    return r;
  }
  async function loadVoices() {
    if (!P.key) throw Object.assign(new Error('Add your ElevenLabs API key first.'), { fix: 'settings' });
    const r = await call('/v2/voices?page_size=100', { headers: { 'xi-api-key': P.key } });
    const j = await r.json();
    P.voices = (j.voices || []).map(v => [v.voice_id, v.name + (v.category && v.category !== 'premade' ? ' (' + v.category + ')' : '')]).sort((a, b) => a[1].localeCompare(b[1]));
    if (!P.voice || !P.voices.some(v => v[0] === P.voice)) { const first = P.voices[0]; if (first && !P.voice) P.voice = first[0]; }
    savePrefs(); return P.voices;
  }
  async function getClip(text, ctx) {
    const k = clipKey(text);
    if (mem.has(k)) return mem.get(k);
    if (inflight.has(k)) return inflight.get(k);
    const p = (async () => {
      const saved = await idbGet(k); if (saved) { mem.set(k, saved); return saved; }
      const body = { text, model_id: P.model };
      if (ctx && ctx.prev) body.previous_text = ctx.prev.slice(-400);
      if (ctx && ctx.next) body.next_text = ctx.next.slice(0, 400);
      const r = await call('/v1/text-to-speech/' + encodeURIComponent(P.voice) + '?output_format=mp3_44100_128', { method: 'POST', headers: { 'xi-api-key': P.key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' }, body: JSON.stringify(body) });
      const blob = await r.blob(); mem.set(k, blob); idbPut(k, blob); return blob;
    })();
    inflight.set(k, p);
    try { return await p; } finally { inflight.delete(k); }
  }
  const ctxAt = (i) => ({ prev: blocks[i - 1] ? textOf(blocks[i - 1]) : '', next: blocks[i + 1] ? textOf(blocks[i + 1]) : '' });
  async function elevenSpeak(text, my, done, failCb) {
    if (!P.key) { failCb('Add your ElevenLabs API key in voice settings, or switch to the browser voice.', 'settings'); return; }
    if (!P.voice) { try { await loadVoices(); } catch (e) { failCb(e.message, e.fix); return; } if (!P.voice) { failCb('This ElevenLabs account has no voices to use.', 'settings'); return; } }
    const name = (P.voices.find(v => v[0] === P.voice) || [0, 'voice ' + P.voice])[1];
    setStatus('Loading ElevenLabs audio…');
    let blob; try { blob = await getClip(text, ctxAt(idx)); } catch (e) { failCb(e.message, e.fix); return; }
    if (my !== run) return;
    setStatus('ElevenLabs: ' + name);
    audio.src = URL.createObjectURL(blob); audio.playbackRate = P.rate;
    audio.onended = () => { if (audio.src) { URL.revokeObjectURL(audio.src); audio.removeAttribute('src'); } if (my === run) done(); };
    audio.onerror = () => { if (my === run) failCb('This audio clip could not be played.'); };
    audio.play().catch(() => { if (my === run) failCb('The browser blocked playback. Press play to start.'); });
    const n = idx + 1; if (blocks[n]) { const t = textOf(blocks[n]); if (t) getClip(t, ctxAt(n)).catch(() => { }); }
  }

  /* saved clips, so replays cost nothing */
  let dbp = null;
  function idb() {
    if (!('indexedDB' in window)) return Promise.reject(new Error('no idb'));
    return dbp || (dbp = new Promise((res, rej) => { const q = indexedDB.open('wsc2026-audio', 1); q.onupgradeneeded = () => q.result.createObjectStore('clips'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }));
  }
  const req = (r) => new Promise((res) => { r.onsuccess = () => res(r.result); r.onerror = () => res(null); });
  async function idbGet(k) { try { const db = await idb(); return await req(db.transaction('clips').objectStore('clips').get(k)); } catch (e) { return null; } }
  async function idbPut(k, v) { try { const db = await idb(); db.transaction('clips', 'readwrite').objectStore('clips').put(v, k); } catch (e) { /* storage full or blocked */ } }
  async function idbStats() {
    try {
      const db = await idb();
      return await new Promise((res) => { let n = 0, size = 0; const c = db.transaction('clips').objectStore('clips').openCursor(); c.onsuccess = () => { const cur = c.result; if (cur) { n++; size += (cur.value && cur.value.size) || 0; cur.continue(); } else res({ n, size }); }; c.onerror = () => res({ n, size }); });
    } catch (e) { return { n: 0, size: 0 }; }
  }
  async function idbClear() { mem.clear(); try { const db = await idb(); await req(db.transaction('clips', 'readwrite').objectStore('clips').clear()); } catch (e) { /* ignore */ } }

  /* ---------- player bar ---------- */
  const ICON = {
    prev: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2.5h2v11H3zM13.5 2.8v10.4L6 8z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11 2.5h2v11h-2zM2.5 2.8v10.4L10 8z" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.3v11.4L13.5 8z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" fill="currentColor"/></svg>',
    gear: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 5.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6zm6.3 3.7-.1-1.8 1.4-1.1-1.5-2.6-1.7.6a5.6 5.6 0 0 0-1.5-.9L10.6.4H7.4l-.3 1.8c-.5.2-1 .5-1.5.9l-1.7-.6L2.4 5.1l1.4 1.1a5.7 5.7 0 0 0 0 1.8L2.4 9.1l1.5 2.6 1.7-.6c.5.4 1 .7 1.5.9l.3 1.8h3.2l.3-1.8c.5-.2 1-.5 1.5-.9l1.7.6 1.5-2.6z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    ear: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3v10L4.5 10H2zM10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const ctl = (name, label, fn, cls) => h('button', { class: 'say-ctl ' + (cls || ''), type: 'button', 'aria-label': label, title: label, html: ICON[name], onclick: fn });
  const prevB = ctl('prev', 'Previous paragraph', () => { if (blocks.length) playFrom(idx - 1); });
  const playB = ctl('play', 'Play', () => { if (playing) pause(); else if (blocks.length) resume(); }, 'main');
  const nextB = ctl('next', 'Next paragraph', () => { if (blocks.length) playFrom(idx + 1); });
  const pos = h('div', { class: 'say-pos' });
  const stat = h('div', { class: 'say-status' });
  const fixB = h('button', { class: 'btn small', type: 'button', hidden: true });
  const rateSel = h('select', { class: 'say-rate', 'aria-label': 'Reading speed', title: 'Reading speed' }, RATES.map(r => h('option', { value: String(r) }, r + '×')));
  rateSel.value = String(P.rate);
  rateSel.onchange = () => { P.rate = parseFloat(rateSel.value) || 1; savePrefs(); if (audio.src) audio.playbackRate = P.rate; };
  const setB = ctl('gear', 'Voice settings', () => openSettings());
  const closeB = ctl('close', 'Close the player', () => hide());
  const bar = h('div', { class: 'say-bar', role: 'region', 'aria-label': 'Read aloud', hidden: true },
    h('div', { class: 'say-ctls' }, prevB, playB, nextB),
    h('div', { class: 'say-info' }, pos, stat), fixB, rateSel, setB, closeB);
  const openBtn = h('button', { class: 'btn small say-open', type: 'button', hidden: true, title: 'Read this page aloud', onclick: () => { if (open) { hide(); return; } show(); const i = firstVisible(); playFrom(i); } }, h('span', { class: 'say-ico', html: ICON.ear }), h('span', null, 'Listen'));

  function firstVisible() { const top = 70; for (let i = 0; i < blocks.length; i++) { const r = blocks[i].getBoundingClientRect(); if (r.bottom > top + 8) return i; } return 0; }
  function show() { open = true; bar.hidden = false; document.body.classList.add('saying'); openBtn.classList.add('on'); paint(); }
  function hide() { halt(); playing = false; open = false; bar.hidden = true; document.body.classList.remove('saying'); openBtn.classList.remove('on'); $$('.say-on').forEach(x => x.classList.remove('say-on')); setStatus(''); scan(); }
  function setStatus(msg, bad, fix) { status = msg || ''; statusBad = !!bad; fixAction = fix || null; paint(); }
  function paint() {
    playB.innerHTML = playing ? ICON.pause : ICON.play; playB.setAttribute('aria-label', playing ? 'Pause' : 'Play'); playB.title = playing ? 'Pause' : 'Play';
    pos.textContent = blocks.length ? 'Paragraph ' + (idx + 1) + ' of ' + blocks.length : 'Nothing to read on this page';
    const touch = matchMedia('(hover: none)').matches;
    stat.textContent = status || (playing ? '' : (touch ? 'Tap any paragraph to start reading from there.' : 'Click any paragraph, or the ▸ beside it, to start reading from there.'));
    stat.classList.toggle('bad', statusBad);
    fixB.hidden = !fixAction; fixB.textContent = fixAction === 'browser' ? 'Use browser voice' : 'Voice settings';
    fixB.onclick = () => { if (fixAction === 'browser') { P.engine = 'browser'; savePrefs(); setStatus(''); resume(); } else openSettings(); };
    if ('mediaSession' in navigator) { try { navigator.mediaSession.playbackState = playing ? 'playing' : 'paused'; } catch (e) { /* ignore */ } }
  }
  if ('mediaSession' in navigator) {
    const set = (a, fn) => { try { navigator.mediaSession.setActionHandler(a, fn); } catch (e) { /* unsupported */ } };
    set('play', () => { if (!playing && blocks.length) resume(); }); set('pause', () => { if (playing) pause(); });
    set('previoustrack', () => blocks.length && playFrom(idx - 1)); set('nexttrack', () => blocks.length && playFrom(idx + 1));
  }

  /* listening mode: a click on any paragraph starts there */
  document.addEventListener('click', (e) => {
    if (!open) return; const el = e.target.closest && e.target.closest('.say'); if (!el || !$('#view').contains(el)) return;
    if (e.target.closest('a, button, input, textarea, select, label, summary, details > summary')) return;
    const sel = window.getSelection && String(window.getSelection()); if (sel && sel.trim()) return;
    startAt(el);
  });
  document.addEventListener('keydown', (e) => {
    if (!open || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'k' || e.key === 'K') { e.preventDefault(); playing ? pause() : resume(); }
  });

  /* ---------- settings dialog ---------- */
  const dlg = h('dialog', { class: 'say-dlg', 'aria-labelledby': 'sayDlgH' });
  function openSettings() {
    if (playing) pause();
    dlg.innerHTML = '';
    const engB = h('input', { type: 'radio', name: 'sayEng', id: 'sayEngB', value: 'browser' }); const engE = h('input', { type: 'radio', name: 'sayEng', id: 'sayEngE', value: 'eleven' });
    (P.engine === 'eleven' ? engE : engB).checked = true;
    /* browser voice */
    const bSel = h('select', { id: 'sayBVoice' });
    const fillB = () => { const vs = browserVoices(); bSel.innerHTML = ''; bSel.append(h('option', { value: '' }, 'Best available English voice')); vs.slice().sort((a, b) => (/^en/i.test(b.lang) - /^en/i.test(a.lang)) || a.name.localeCompare(b.name)).forEach(v => bSel.append(h('option', { value: v.name }, v.name + ' (' + v.lang + ')'))); bSel.value = P.bvoice; if (bSel.value !== P.bvoice) bSel.value = ''; };
    fillB(); if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', fillB, { once: true });
    const bNote = h('p', { class: 'hint fine' }, 'Free and private: the text never leaves your device. Quality depends on your browser. Microsoft Edge has the most natural free voices (names ending “Online (Natural)”).');
    const bBox = h('div', { class: 'say-sec' }, h('label', { for: 'sayBVoice' }, 'Voice'), bSel, bNote);
    /* ElevenLabs */
    const key = h('input', { type: 'password', id: 'sayKey', autocomplete: 'off', spellcheck: 'false', placeholder: 'Paste your ElevenLabs API key' }); key.value = P.key;
    const showK = h('button', { class: 'btn small ghost', type: 'button', onclick: () => { key.type = key.type === 'password' ? 'text' : 'password'; showK.textContent = key.type === 'password' ? 'Show' : 'Hide'; } }, 'Show');
    const vSel = h('select', { id: 'sayVoice' });
    const vId = h('input', { type: 'text', id: 'sayVoiceId', autocomplete: 'off', spellcheck: 'false', placeholder: 'or paste a voice ID' }); vId.value = P.voice;
    const fillV = () => { vSel.innerHTML = ''; if (!P.voices.length) vSel.append(h('option', { value: '' }, 'Load your voices first')); P.voices.forEach(([id, name]) => vSel.append(h('option', { value: id }, name))); vSel.value = P.voice; if (vSel.value !== P.voice && P.voices.length) vSel.append(h('option', { value: P.voice, selected: true }, 'Voice ID ' + P.voice)); };
    fillV();
    vSel.onchange = () => { vId.value = vSel.value; };
    const eMsg = h('p', { class: 'say-msg', role: 'status' });
    const loadB = h('button', { class: 'btn small', type: 'button' }, 'Load my voices');
    loadB.onclick = async () => { P.key = key.value.trim(); savePrefs(); eMsg.className = 'say-msg'; eMsg.textContent = 'Loading…'; loadB.disabled = true; try { const vs = await loadVoices(); vId.value = P.voice; fillV(); eMsg.textContent = vs.length + ' voices loaded.'; } catch (e) { eMsg.className = 'say-msg bad'; eMsg.textContent = e.message; } loadB.disabled = false; };
    const mSel = h('select', { id: 'sayModel' }, MODELS.map(([id, label]) => h('option', { value: id }, label))); mSel.value = P.model;
    const store = h('span', { class: 'hint fine' }, 'Checking saved audio…');
    const clearB = h('button', { class: 'btn small ghost', type: 'button', onclick: async () => { await idbClear(); paintStore(); } }, 'Delete saved audio');
    const paintStore = async () => { const s = await idbStats(); store.textContent = s.n ? 'Saved in this browser: ' + s.n + ' clips, ' + (s.size / 1048576).toFixed(1) + ' MB. Replaying them uses no credits.' : 'No ElevenLabs audio saved in this browser yet.'; clearB.hidden = !s.n; };
    paintStore();
    const eBox = h('div', { class: 'say-sec' },
      h('label', { for: 'sayKey' }, 'API key'), h('div', { class: 'say-row' }, key, showK),
      h('p', { class: 'hint fine' }, 'Kept only in this browser and sent only to ElevenLabs. Safest is a restricted key: in ElevenLabs, create an API key with only Text to Speech and Voices (read) allowed, and set a credit limit on it.'),
      h('label', { for: 'sayVoice' }, 'Voice'), h('div', { class: 'say-row' }, vSel, loadB), vId,
      h('label', { for: 'sayModel' }, 'Model'), mSel,
      h('p', { class: 'hint fine' }, 'ElevenLabs charges by character. A full study unit is roughly 8,000 to 15,000 characters; the player fetches one paragraph at a time (plus the next one), so you only pay for what you play.'),
      window.claude ? h('p', { class: 'hint fine' }, 'Inside the Claude app, connections to other sites may be blocked. If ElevenLabs fails here, it will still work on the website version of this platform.') : null,
      eMsg, h('div', { class: 'say-row' }, store, clearB));
    const paintEng = () => { bBox.hidden = !engB.checked; eBox.hidden = !engE.checked; };
    engB.onchange = engE.onchange = paintEng; paintEng();
    const rSel = h('select', { id: 'sayRate' }, RATES.map(r => h('option', { value: String(r) }, r + '×'))); rSel.value = String(P.rate);
    const testB = h('button', { class: 'btn', type: 'button' }, 'Test voice');
    const commit = () => {
      P.engine = engE.checked ? 'eleven' : 'browser'; P.bvoice = bSel.value; P.key = key.value.trim();
      P.voice = (vId.value.trim() || vSel.value || '').trim(); P.model = mSel.value; P.rate = parseFloat(rSel.value) || 1; rateSel.value = String(P.rate); savePrefs();
    };
    testB.onclick = async () => {
      commit(); halt(); eMsg.className = 'say-msg'; const my = run; const sample = 'Are we there yet? This is how the study units will sound.';
      if (P.engine === 'browser') { browserSpeak(sample, my, () => { }, (m) => { eMsg.textContent = m; }); return; }
      eMsg.textContent = 'Fetching a sample…';
      try { if (!P.voice) { await loadVoices(); vId.value = P.voice; fillV(); } const blob = await getClip(sample); audio.src = URL.createObjectURL(blob); audio.playbackRate = P.rate; audio.onended = () => { URL.revokeObjectURL(audio.src); audio.removeAttribute('src'); }; audio.onerror = null; await audio.play(); eMsg.textContent = 'Playing a sample.'; }
      catch (e) { eMsg.className = 'say-msg bad'; eMsg.textContent = e.message; }
    };
    const done = h('button', { class: 'btn primary', type: 'button', onclick: () => dlg.close() }, 'Done');
    dlg.append(
      h('h2', { id: 'sayDlgH' }, 'Read-aloud voice'),
      h('fieldset', { class: 'say-eng' }, h('legend', null, 'Voice engine'),
        h('label', { for: 'sayEngB' }, engB, h('span', null, h('strong', null, 'Browser voice'), h('small', null, 'Free, no account'))),
        h('label', { for: 'sayEngE' }, engE, h('span', null, h('strong', null, 'ElevenLabs'), h('small', null, 'Natural voices, your API key')))),
      bBox, eBox,
      h('div', { class: 'say-sec' }, h('label', { for: 'sayRate' }, 'Speed'), rSel),
      h('div', { class: 'say-foot' }, testB, done));
    dlg.addEventListener('close', () => { commit(); halt(); setStatus(''); paint(); }, { once: true });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  /* ---------- wiring ---------- */
  function init() {
    const top = $('.top'); top.append(openBtn);
    document.body.append(bar, dlg);
    const view = $('#view'); let t = null;
    new MutationObserver((recs) => {
      if (recs.every(r => r.target.closest && r.target.closest('.timer'))) return;
      clearTimeout(t); t = setTimeout(() => {
        const cur = blocks[idx];
        if (cur && !cur.isConnected) { halt(); playing = false; idx = 0; setStatus(''); }
        scan(); if (open) { mark(false); paint(); }
      }, 60);
    }).observe(view, { childList: true, subtree: true });
    if ('speechSynthesis' in window) speechSynthesis.getVoices();
    window.addEventListener('pagehide', halt);
  }
  init();
  A.listen = { scan, startAt, show, hide, prefs: P, splitText };
})();
