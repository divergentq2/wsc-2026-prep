# Are We There Yet Prep

A preparation platform for the World Scholar's Cup 2026 theme, "Are We There Yet?", built for the Tokyo-Yokohama Global Round (11 to 15 December 2026).

**Live site:** https://divergentq2.github.io/wsc-2026-prep/

This is an unofficial study aid. It is not affiliated with or endorsed by the World Scholar's Cup. The 15 section titles and the items listed under each unit come from the official outline at [scholarscup.org/themes/2026](https://scholarscup.org/themes/2026/). Everything else (explanations, questions, prompts, motions, guides) is this project's own preparation material.

## What is in it

- **Syllabus map**: all 15 sections and 537 named items of the outline, each traced to a study unit.
- **Learn**: 103 units with background, key terms, links across subjects, what is uncertain or disputed, and sources.
- **Question bank**: about 1,000 five-option questions with explanations (recall, concept, interpretation, cross-subject).
- **Scholar's Challenge**: timed papers where you may mark more than one answer.
- **Scholar's Bowl**: team rounds on one screen, for one to four teams.
- **Collaborative Writing**: 26 prompts, each with a planner, timers and two model responses.
- **Team Debate**: 33 motions with both cases, rebuttal drills and timers.
- **Dashboard and Review**: progress, accuracy by kind of question, mistakes to revisit, marked units and notes.

Progress is saved in your browser (localStorage). Use Export and Import on the Dashboard to move it between devices.

## Accuracy

The content was researched and written with AI assistance. Many facts were not re-checked against primary sources. Each unit lists what is uncertain under "Uncertain or disputed". Check anything you plan to rely on.

The official pages do not state question counts, timings or point values for the events. The practice settings here (for example five options, 30 seconds a question, 1/n credit for n marked answers) are this project's own and are labelled as such in the app.

## Run it locally

No install step. With Node 18 or later:

```
node tools/serve.mjs 8765
```

Then open http://localhost:8765. You can also open `site/index.html` directly in a browser.

## Add or change content

Content lives as plain-text records in `content/*.md`. The record format is described in `plan/FORMAT.md`.

1. Add or edit a record file in `content/`.
2. Run `node tools/build.mjs`. It rewrites `site/data/*.js` and `plan/audit.txt`, and reports any outline item from `plan/inventory.txt` that no unit teaches.
3. Commit and push. The site redeploys automatically.

## Layout

```
content/   theory, questions, prompts, motions and guides as text records
plan/      syllabus inventory, record format, latest audit
site/      the app (HTML, CSS, vanilla JS) and generated data
tools/     build script and a small local server
```
