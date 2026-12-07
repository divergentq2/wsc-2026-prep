// Build script: plan/inventory.txt + content/*.md  ->  site/data/*.js  + plan/audit.txt
// Run: node tools/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content');
const OUT = path.join(ROOT, 'site', 'data');
fs.mkdirSync(OUT, { recursive: true });

const problems = [];   // things that must be fixed
const notes = [];      // informational
const problem = (m) => problems.push(m);

/* ---------- text helpers ---------- */
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[‘’ʻʼ`]/g, "'").replace(/[“”]/g, '"')
  .replace(/[‐-―]/g, '-').replace(/ /g, ' ').toLowerCase();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const hash = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
const list = (s, sep = /[;,]/) => String(s || '').split(sep).map(x => x.trim()).filter(Boolean);

function inline(raw) {
  let s = esc(String(raw).trim());
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
  s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
  return s;
}

function md(raw) {
  const lines = String(raw || '').replace(/\r/g, '').split('\n');
  const out = []; let para = []; let listType = null; let quote = [];
  const flushPara = () => { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } };
  const flushList = () => { if (listType) { out.push(`</${listType}>`); listType = null; } };
  const flushQuote = () => { if (quote.length) { out.push('<blockquote><p>' + inline(quote.join(' ')) + '</p></blockquote>'); quote = []; } };
  const flushAll = () => { flushPara(); flushList(); flushQuote(); };
  for (const line0 of lines) {
    const line = line0.trimEnd();
    let m;
    if (!line.trim()) { flushAll(); continue; }
    if ((m = line.match(/^(#{2,5})\s+(.*)$/))) {
      flushAll();
      const lvl = m[1].length <= 3 ? 3 : 4;
      const text = m[2].replace(/\s*#+\s*$/, '');
      out.push(`<h${lvl} id="h-${slug(text)}">${inline(text)}</h${lvl}>`);
      continue;
    }
    if ((m = line.match(/^\s*[-*•]\s+(.*)$/))) {
      flushPara(); flushQuote();
      if (listType !== 'ul') { flushList(); out.push('<ul>'); listType = 'ul'; }
      out.push('<li>' + inline(m[1]) + '</li>'); continue;
    }
    if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      flushPara(); flushQuote();
      if (listType !== 'ol') { flushList(); out.push('<ol>'); listType = 'ol'; }
      out.push('<li>' + inline(m[1]) + '</li>'); continue;
    }
    if ((m = line.match(/^>\s?(.*)$/))) { flushPara(); flushList(); quote.push(m[1]); continue; }
    if (listType && /^\s{2,}\S/.test(line0)) { // continuation of a list item
      const last = out.pop(); out.push(last.replace(/<\/li>$/, ' ' + inline(line.trim()) + '</li>')); continue;
    }
    flushList(); flushQuote();
    para.push(line.trim());
  }
  flushAll();
  return out.join('\n');
}
const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

/* ---------- inventory ---------- */
const sections = []; const topicMeta = {};
{
  const txt = fs.readFileSync(path.join(ROOT, 'plan', 'inventory.txt'), 'utf8');
  let sec = null, top = null;
  for (const line of txt.split(/\r?\n/)) {
    if (!line.trim() || line.startsWith('#')) continue;
    let m;
    if ((m = line.match(/^@section\s+(\S+)\s*\|\s*(\d+)\s*\|\s*(.+)$/))) { sec = { id: m[1], num: +m[2], title: m[3].trim(), topics: [] }; sections.push(sec); continue; }
    if ((m = line.match(/^@topic\s+(\S+)\s*\|\s*(.+?)\s*\|\s*(\S+)\s*$/))) { top = { id: m[1], sec: sec.id, title: m[2], assign: m[3], items: [] }; topicMeta[top.id] = top; sec.topics.push(top.id); continue; }
    if ((m = line.match(/^-\s+(.+)$/))) { const [label, match] = m[1].split(/\s+~\s+/); top.items.push({ label: label.trim(), match: (match || label).trim() }); continue; }
    problem(`inventory: unparsed line: ${line}`);
  }
}

/* ---------- record parser ---------- */
const HEADER_KEYS = {
  topic: ['id', 'title', 'disciplines', 'official'],
  question: ['topic', 'type', 'diff', 'q', 'A', 'B', 'C', 'D', 'E', 'answer', 'explain', 'links', 'mode'],
  prompt: ['id', 'kind', 'field', 'topics', 'prompt'],
  motion: ['id', 'motion', 'field', 'topics'],
  guide: ['id', 'area', 'order', 'title', 'summary'],
};
const PART_KEYS = {
  approach: ['label', 'thesis', 'outline'],
  'prop-arg': ['claim', 'reasoning', 'evidence'],
  'opp-arg': ['claim', 'reasoning', 'evidence'],
  rebuttal: ['side', 'against', 'response'],
  assumptions: ['prop', 'opp'],
  weaknesses: ['prop', 'opp'],
};
function kv(text, keys, where) {
  const o = {}; let cur = null;
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*\**([A-Za-z][\w-]*)\**\s*:\**\s?(.*)$/);
    const key = m && keys.find(k => k.toLowerCase() === m[1].toLowerCase());
    if (key) { cur = key; o[cur] = m[2]; }
    else if (cur) o[cur] += '\n' + line;
    else if (line.trim()) notes.push(`${where}: stray text before first key: "${line.trim().slice(0, 60)}"`);
  }
  for (const k of Object.keys(o)) o[k] = o[k].trim();
  return o;
}
function parseFile(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/\r/g, '').replace(/^﻿/, '');
  const lines = text.split('\n'); const recs = []; let rec = null; let part = null; let hdr = [];
  const base = path.basename(file);
  const closeHeader = () => { if (rec && hdr) { rec.fields = kv(hdr.join('\n'), HEADER_KEYS[rec.type], `${base}:${rec.line}`); hdr = null; } };
  lines.forEach((line, i) => {
    const m = line.match(/^\s*@@([a-z-]+)\s*$/i);
    if (m) {
      const name = m[1].toLowerCase();
      if (HEADER_KEYS[name]) {
        if (rec) { problem(`${base}:${i + 1}: new @@${name} before @@end of record at line ${rec.line}`); closeHeader(); recs.push(rec); }
        rec = { type: name, file: base, line: i + 1, fields: {}, parts: [] }; hdr = []; part = null; return;
      }
      if (name === 'end') { if (rec) { closeHeader(); recs.push(rec); } rec = null; part = null; return; }
      if (rec) { closeHeader(); part = { name, text: '' }; rec.parts.push(part); return; }
      return;
    }
    if (!rec) return;
    if (hdr) hdr.push(line); else if (part) part.text += line + '\n';
  });
  if (rec) { problem(`${base}: record at line ${rec.line} has no @@end`); closeHeader(); recs.push(rec); }
  return recs;
}
const pairs = (text, n = 2) => { // "a :: b" lines with continuation
  const rows = [];
  for (const line of String(text || '').split('\n')) {
    if (!line.trim()) continue;
    const cells = line.replace(/^\s*[-*]\s+/, '').split(/\s+::\s+/);
    if (cells.length >= n) rows.push(cells.length > n ? [...cells.slice(0, n - 1), cells.slice(n - 1).join(' :: ')] : cells);
    else if (rows.length) rows[rows.length - 1][n - 1] += ' ' + line.trim();
  }
  return rows.map(r => r.map(c => c.trim()));
};
const bullets = (text) => {
  const rows = [];
  for (const line of String(text || '').split('\n')) {
    if (!line.trim()) continue;
    const m = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m) rows.push(m[1].trim()); else if (rows.length) rows[rows.length - 1] += ' ' + line.trim(); else rows.push(line.trim());
  }
  return rows;
};
const partsOf = (rec, name) => rec.parts.filter(p => p.name === name);
const partText = (rec, name) => partsOf(rec, name).map(p => p.text.trim()).join('\n\n');

/* ---------- load all records ---------- */
let records = [];
if (fs.existsSync(CONTENT)) for (const f of fs.readdirSync(CONTENT).filter(f => f.endsWith('.md')).sort()) records = records.concat(parseFile(path.join(CONTENT, f)));

/* ---------- topics ---------- */
const topics = {};
for (const r of records.filter(r => r.type === 'topic')) {
  const id = (r.fields.id || '').trim(); const meta = topicMeta[id];
  const where = `${r.file}:${r.line} topic ${id}`;
  if (!meta) { problem(`${where}: id not in inventory`); continue; }
  if (topics[id]) { problem(`${where}: duplicate topic record`); continue; }
  const bodyRaw = partText(r, 'body');
  const html = md(bodyRaw);
  const terms = pairs(partText(r, 'terms')).map(([t, d]) => [inline(t), inline(d)]);
  const connections = pairs(partText(r, 'connections')).map(([to, text]) => {
    const tid = to.replace(/[\[\]()]/g, '').trim();
    if (/^s\d\d-/.test(tid) && !topicMeta[tid]) problem(`${where}: connection to unknown topic "${tid}"`);
    return topicMeta[tid] ? { to: tid, text: inline(text) } : { label: tid, text: inline(text) };
  });
  const sources = pairs(partText(r, 'sources'), 3).map(([kind, label, url]) => {
    url = url.replace(/[<>]/g, '').trim();
    if (!/^https?:\/\//.test(url)) { notes.push(`${where}: source without valid url: ${label}`); return null; }
    return { kind: /^off/i.test(kind) ? 'official' : 'research', label: esc(label), url: esc(url) };
  }).filter(Boolean);
  const t = {
    id, sec: meta.sec, title: meta.title, items: meta.items.map(i => i.label),
    disciplines: list(r.fields.disciplines, /;/), official: inline(r.fields.official || ''),
    html, terms, connections, disputed: md(partText(r, 'disputed')), prompts: bullets(partText(r, 'prompts')).map(inline), sources,
    words: plain(html).split(/\s+/).length,
  };
  // audit: every inventory item must appear
  const hay = norm([bodyRaw, partText(r, 'terms'), r.fields.official, partText(r, 'disputed')].join('\n'));
  const missing = meta.items.filter(i => !hay.includes(norm(i.match)));
  if (missing.length) problem(`${where}: inventory items not found in text: ${missing.map(i => `"${i.match}"`).join(', ')}`);
  if (!t.official) problem(`${where}: missing official: line`);
  if (t.words < 250) problem(`${where}: body is only ${t.words} words`);
  if (t.connections.length < 2) problem(`${where}: fewer than 2 connections`);
  if (!t.sources.length) problem(`${where}: no sources`);
  topics[id] = t;
}
for (const id of Object.keys(topicMeta)) if (!topics[id]) problem(`MISSING TOPIC: ${id} (${topicMeta[id].assign})`);

/* ---------- questions ---------- */
const questions = []; const seenQ = new Set();
for (const r of records.filter(r => r.type === 'question')) {
  const f = r.fields; const where = `${r.file}:${r.line} question`;
  const topic = (f.topic || '').trim();
  if (!topicMeta[topic]) { problem(`${where}: unknown topic "${topic}"`); continue; }
  const opts = ['A', 'B', 'C', 'D', 'E'].map(k => f[k]);
  if (opts.some(o => !o)) { problem(`${where}: needs five options A-E`); continue; }
  const ans = 'ABCDE'.indexOf((f.answer || '').trim().charAt(0).toUpperCase());
  if (ans < 0) { problem(`${where}: bad answer "${f.answer}"`); continue; }
  if (!f.q || !f.explain) { problem(`${where}: missing q or explain`); continue; }
  let type = (f.type || '').trim().toLowerCase(); if (!['fact', 'concept', 'interpret', 'connect'].includes(type)) { notes.push(`${where}: type "${type}" -> concept`); type = 'concept'; }
  let diff = parseInt(f.diff, 10); if (![1, 2, 3].includes(diff)) diff = 2;
  const id = 'q' + hash(norm(f.q));
  if (seenQ.has(id)) { notes.push(`${where}: duplicate question text skipped`); continue; }
  seenQ.add(id);
  const links = list(f.links).filter(x => { if (topicMeta[x]) return true; notes.push(`${where}: link to unknown topic "${x}" dropped`); return false; });
  questions.push({ id, topic, sec: topicMeta[topic].sec, type, diff, q: inline(f.q), o: opts.map(inline), a: ans, ex: inline(f.explain), links, bowl: /bowl/i.test(f.mode || '') ? 1 : 0 });
}

/* ---------- prompts ---------- */
const prompts = [];
for (const r of records.filter(r => r.type === 'prompt')) {
  const f = r.fields; const where = `${r.file}:${r.line} prompt ${f.id}`;
  const approaches = []; let cur = null;
  for (const p of r.parts) {
    if (p.name === 'approach') { const o = kv(p.text, PART_KEYS.approach, where); cur = { label: inline(o.label || 'Approach'), thesis: inline(o.thesis || ''), outline: bullets(o.outline || '').map(inline), model: '', analysis: '' }; approaches.push(cur); }
    else if (p.name === 'model' && cur) cur.model = md(p.text);
    else if (p.name === 'analysis' && cur) cur.analysis = md(p.text);
  }
  if (!f.id || !f.prompt) { problem(`${where}: missing id or prompt`); continue; }
  if (approaches.length < 2) problem(`${where}: fewer than two approaches`);
  for (const a of approaches) if (plain(a.model).split(' ').length < 250) problem(`${where}: model response under 250 words (${a.label})`);
  const tps = list(f.topics).filter(x => topicMeta[x] || (notes.push(`${where}: unknown topic ${x}`), false));
  prompts.push({ id: f.id.trim(), kind: /creat/i.test(f.kind || '') ? 'creative' : 'persuasive', field: list(f.field, /;/), topics: tps, prompt: inline(f.prompt), angle: md(partText(r, 'angle')), approaches,
    evidence: pairs(partText(r, 'evidence')).map(([to, text]) => ({ to: topicMeta[to] ? to : null, label: topicMeta[to] ? null : to, text: inline(text) })) });
}

/* ---------- motions ---------- */
const motions = [];
for (const r of records.filter(r => r.type === 'motion')) {
  const f = r.fields; const where = `${r.file}:${r.line} motion ${f.id}`;
  if (!f.id || !f.motion) { problem(`${where}: missing id or motion`); continue; }
  const args = (name) => partsOf(r, name).map(p => { const o = kv(p.text, PART_KEYS[name], where); return { claim: inline(o.claim || ''), reasoning: md(o.reasoning || ''), evidence: md(o.evidence || '') }; });
  const two = (name) => { const o = kv(partText(r, name), PART_KEYS[name], where); return { prop: md(o.prop || ''), opp: md(o.opp || '') }; };
  const rebuttals = partsOf(r, 'rebuttal').map(p => { const o = kv(p.text, PART_KEYS.rebuttal, where); return { side: /^o/i.test(o.side || '') ? 'opp' : 'prop', against: inline(o.against || ''), response: md(o.response || '') }; });
  const m = { id: f.id.trim(), motion: inline(f.motion), field: list(f.field, /;/), topics: list(f.topics).filter(x => topicMeta[x]), context: md(partText(r, 'context')), prop: args('prop-arg'), opp: args('opp-arg'), rebuttals, assumptions: two('assumptions'), weaknesses: two('weaknesses'), twist: md(partText(r, 'twist')) };
  if (m.prop.length < 3 || m.opp.length < 3) problem(`${where}: needs at least 3 arguments per side (has ${m.prop.length}/${m.opp.length})`);
  if (rebuttals.filter(x => x.side === 'prop').length < 2 || rebuttals.filter(x => x.side === 'opp').length < 2) problem(`${where}: too few rebuttals`);
  motions.push(m);
}

/* ---------- guides ---------- */
const guides = [];
for (const r of records.filter(r => r.type === 'guide')) {
  const f = r.fields;
  if (!f.id || !f.title) { problem(`${r.file}:${r.line} guide: missing id/title`); continue; }
  guides.push({ id: f.id.trim(), area: (f.area || 'writing').trim().toLowerCase(), order: parseInt(f.order, 10) || 99, title: inline(f.title), summary: inline(f.summary || ''), html: md(partText(r, 'body')) });
}
guides.sort((a, b) => a.area.localeCompare(b.area) || a.order - b.order);
const byId = (a, b) => a.id.localeCompare(b.id, undefined, { numeric: true });
prompts.sort(byId); motions.sort(byId);

/* ---------- per-topic checks ---------- */
const qPerTopic = {}; for (const q of questions) qPerTopic[q.topic] = (qPerTopic[q.topic] || 0) + 1;
for (const id of Object.keys(topicMeta)) if (topics[id] && (qPerTopic[id] || 0) < 3) problem(`topic ${id}: only ${qPerTopic[id] || 0} questions (needs 3+)`);
const ansDist = [0, 0, 0, 0, 0]; questions.forEach(q => ansDist[q.a]++);

/* ---------- write ---------- */
const LS = new RegExp('[' + String.fromCharCode(0x2028) + String.fromCharCode(0x2029) + ']', 'g');
const js = (name, obj) => 'WSC.' + name + ' = ' + JSON.stringify(obj).replace(/</g, String.fromCharCode(92) + 'u003c').replace(LS, ' ') + ';' + String.fromCharCode(10);
const counts = { sections: sections.length, topics: Object.keys(topics).length, topicsExpected: Object.keys(topicMeta).length, items: Object.values(topicMeta).reduce((n, t) => n + t.items.length, 0), questions: questions.length, bowl: questions.filter(q => q.bowl).length, prompts: prompts.length, motions: motions.length, guides: guides.length, words: Object.values(topics).reduce((n, t) => n + t.words, 0) };
const stubs = {}; // inventory topics without content yet: keep the syllabus map complete and honest
for (const id of Object.keys(topicMeta)) if (!topics[id]) stubs[id] = { id, sec: topicMeta[id].sec, title: topicMeta[id].title, items: topicMeta[id].items.map(i => i.label), missing: 1 };
fs.writeFileSync(path.join(OUT, 'core.js'), 'window.WSC = window.WSC || {};\n' + js('meta', { built: new Date().toISOString().slice(0, 10), source: 'https://scholarscup.org/themes/2026/', counts }) + js('sections', sections));
fs.writeFileSync(path.join(OUT, 'theory.js'), js('topics', { ...stubs, ...topics }));
fs.writeFileSync(path.join(OUT, 'questions.js'), js('questions', questions));
fs.writeFileSync(path.join(OUT, 'practice.js'), js('prompts', prompts) + js('motions', motions) + js('guides', guides));

const report = [
  `BUILD ${new Date().toISOString()}`,
  `counts: ${JSON.stringify(counts)}`,
  `answer distribution A-E: ${ansDist.join(' ')}`,
  `question types: ${['fact', 'concept', 'interpret', 'connect'].map(t => t + '=' + questions.filter(q => q.type === t).length).join(' ')}`,
  `difficulty: ${[1, 2, 3].map(d => d + '=' + questions.filter(q => q.diff === d).length).join(' ')}`,
  '', `PROBLEMS (${problems.length})`, ...problems, '', `NOTES (${notes.length})`, ...notes, '',
  'PER TOPIC (words / questions)',
  ...sections.flatMap(s => [`${s.num}. ${s.title}`, ...s.topics.map(id => `   ${id.padEnd(30)} ${String(topics[id] ? topics[id].words : 'MISSING').padStart(7)} w  ${String(qPerTopic[id] || 0).padStart(3)} q`)]),
].join('\n');
fs.writeFileSync(path.join(ROOT, 'plan', 'audit.txt'), report);
console.log(report.split('\nPER TOPIC')[0].split('\n').slice(0, 60).join('\n'));
