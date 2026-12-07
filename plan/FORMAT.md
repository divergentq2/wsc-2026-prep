# Content format for the WSC 2026 preparation platform

All content lives in plain-text files under `content/`. A build script parses every
`content/*.md` file into the app's data. Files are a sequence of **records**.
Anything outside a record is ignored. Write files with the Write tool; split a big
assignment over several files (`content/A07-theory-1.md`, `content/A07-theory-2.md`,
`content/A07-questions.md`) rather than one enormous file. Never overwrite a file
that belongs to another assignment.

## Grammar

- A record starts with a line `@@topic`, `@@question`, `@@prompt`, `@@motion` or `@@guide`
  and ends with a line `@@end`.
- Directly after the start line come **header fields**: `key: value`, one per line.
  A value may continue on following lines until the next known key or `@@` line.
- After the header come **parts**: a line `@@partname` followed by text until the next `@@` line.
- Markdown allowed inside body text: paragraphs separated by blank lines, `### Heading`,
  `#### Sub-heading`, `**bold**`, `*italic*`, `- bullet` lists, `1. numbered` lists,
  `> callout`, and `[text](https://url)` links. No HTML, no tables, no images, no code fences.
- Never start a line of ordinary text with `@@`.

## 1. Theory: `@@topic`

One record per topic id in `plan/inventory.txt` (ids and titles are fixed there).

```
@@topic
id: s06-laws
disciplines: Psychology; Management; Computer science
official: One to three sentences paraphrasing ONLY what the official outline says or asks
  about this topic (its questions and named items). No added facts here.
@@body
Opening paragraph(s) that orient the reader: what this is, why it is in a syllabus
about "Are We There Yet?".

### A major part
Paragraphs...

#### Hofstadter's Law
Every named item in the inventory for this topic gets its own `####` sub-heading
(or, for a pure vocabulary term inside running prose, bold on first use) and a real
explanation: what it is, who/when/where, how it works, why it matters, an example.

@@terms
term :: one-sentence definition
another term :: definition
@@connections
s02-progress-bar :: Two to four sentences on a real intellectual link to another syllabus topic (use ids from the inventory).
Economics :: A link to a discipline or idea outside the outline may use a plain label instead of an id.
@@disputed
Optional. What is uncertain, contested, commonly misreported, or where sources disagree.
@@prompts
- A discussion question (the outline's own "discuss with your team" question, paraphrased, or a harder one of ours)
- Another
@@sources
official :: Label of the resource the outline links :: https://exact-url-from-the-outline
research :: Publisher or author, title :: https://url-you-actually-saw
@@end
```

Rules for theory:

- **Depth.** This is the study resource itself, not an introduction. Typical topic:
  500–1,200 words of body; work lists (poems, paintings, songs) 120–250 words per work;
  term lists 60–150 words per term. Simple topics can be shorter; do not pad.
- **Adapt the teaching to the subject.** History gets chronology and causes; science gets
  mechanism; artworks get what is depicted, how it is made, context, and how it speaks to
  the theme; poems get situation, form, imagery, tone and interpretation; ethics gets the
  competing positions. Do not force one template on everything.
- **For every work** (poem, painting, song, film, story): creator, date, medium/form,
  what happens in it or what it looks/sounds like, context, at least one interpretation,
  and the link to the section's theme and the "Are We There Yet?" idea. Give the factual
  hooks a quiz could ask (dates, places, collections, forms, first lines by description).
- **Copyright.** Never reproduce lyrics. Never quote more than one short phrase (under
  15 words) from any poem, story, song or article; describe and paraphrase instead.
- **Official vs supplementary.** `official:` and `official ::` sources are only what the
  outline says/links. Everything else is our supplementary research. Never state that the
  outline requires something it does not name.
- **Accuracy.** Verify anything you are not certain of with WebSearch, especially events
  from 2024–2026, dates, attributions, numbers and quotations. Do not invent statistics,
  quotations, or URLs. A `research ::` URL must be one you saw in search results or one
  you are certain exists (e.g. a museum's object page linked by the outline, a Britannica
  or Wikipedia article you verified). If a fact is uncertain or sources disagree, say so
  in the body and put the detail in `@@disputed`. If the outline itself contains an error
  or oddity (a misspelling, a doubtful date), note it there too, politely.
- **Connections** must be meaningful: 3–6 per topic, at least two to topics in *other*
  sections, plus outside disciplines where real. Explain the link; do not just assert it.
- Write in clear, direct prose for a strong 14–18-year-old reader. No filler, no "in
  conclusion", no hype. British or American spelling, consistently per file.

## 2. Questions: `@@question`

```
@@question
topic: s06-laws
type: fact
diff: 1
q: Which "law" says a task always takes longer than expected, even when you take the law itself into account?
A: Brooks' Law
B: Hofstadter's Law
C: Conway's Law
D: Illich's Law
E: Putt's Law
answer: B
explain: Hofstadter's Law is self-referential: ... (2–4 sentences: why the answer is right AND why the tempting wrong options are wrong).
links: s06-gantt
@@end
```

- `type`: `fact` (recall), `concept` (understanding why/how), `interpret` (reading a work,
  quotation, scenario or data), `connect` (requires linking two or more topics/disciplines;
  list the other topic ids in `links:`).
- `diff`: 1 (straightforward), 2 (needs thought), 3 (hard; two-step reasoning or fine distinctions).
- Exactly five options A–E, one correct. Distractors must be plausible and drawn from the
  same field (ideally other syllabus items). Spread correct answers evenly over A–E.
  No "all of the above"/"none of the above". Options short (ideally under 12 words).
- Mix per assignment: roughly 30% fact, 30% concept, 20% interpret, 20% connect; difficulty
  roughly 30% / 45% / 25%. Every topic needs at least 3 questions; every named work/term
  should be the answer or the subject of at least one question where feasible.
- WSC questions are often playful or scenario-based ("Your friend refuses to cross the
  street until she has pressed the button three times. Which idea would she be least happy
  to learn about?"). Write many like that, not just "What is X?".
- Optional header `mode: bowl` marks a Scholar's Bowl-style question (see assignment B1).

## 3. Collaborative Writing: `@@prompt` and `@@guide`

```
@@prompt
id: w07
kind: persuasive            (or: creative)
field: Technology; Ethics
topics: s08-fake-ai, s02-placebo
prompt: The prompt exactly as a scholar would see it on the day.
@@angle
What the prompt is really asking; the obvious reading and two or three less obvious
readings; traps to avoid; terms to define.
@@approach
label: Short name of the approach
thesis: One-sentence thesis.
outline:
- Paragraph-by-paragraph plan
- ...
@@model
A complete model response of 380–520 words written as a strong scholar would under time
pressure, using syllabus knowledge as evidence.
@@analysis
Why it works: structure, how evidence is used, the reasoning moves, what a marker would
reward, and one honest weakness.
@@approach
label: A genuinely different approach (other side, other form, other lens)
thesis: ...
outline:
- ...
@@model
...
@@analysis
...
@@evidence
s08-mechanical-turk :: How this syllabus topic could be used as evidence for this prompt.
s02-placebo :: ...
@@end
```

Each `@@approach` is followed by its own `@@model` and `@@analysis`.

```
@@guide
id: g-writing-thesis
area: writing              (writing | debate | bowl | challenge)
order: 2
title: Building a thesis that can lose
summary: One sentence.
@@body
Markdown lesson with worked examples drawn from the 2026 syllabus.
@@end
```

## 4. Team Debate: `@@motion`

```
@@motion
id: d03
motion: Resolved: That ...
field: Technology; Ethics
topics: s08-fake-ai, s08-fake-demos
@@context
What the motion means; key terms to define; what each side must actually prove; where
the real clash is.
@@prop-arg
claim: One-sentence claim.
reasoning: The logic, step by step.
evidence: Specific examples (syllabus items first).
@@prop-arg
...   (3 or 4 per side)
@@opp-arg
claim: ...
reasoning: ...
evidence: ...
@@rebuttal
side: prop                  (who is speaking: prop answers an opp argument, or opp answers prop)
against: The opposing point being answered, in one sentence.
response: The rebuttal.
@@rebuttal
...   (at least 3 for each side)
@@assumptions
prop: What Proposition must assume for its case to hold.
opp: What Opposition must assume.
@@weaknesses
prop: Where Proposition's case is most exposed and how Opposition should attack it.
opp: Where Opposition's case is most exposed and how Proposition should attack it.
@@twist
Alternative interpretations of the motion and less obvious arguments for either side.
@@end
```
