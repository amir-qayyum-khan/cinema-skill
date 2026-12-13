# Cinema Skill: Catalogue + Skill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Owner rule: implementer and reviewer subagents run on **Sonnet**; small re-reviews on Haiku.

**Goal:** Build the researched cinematography catalogue and the `/cinema` skill (create, prompt audit, clip audit, MCP generation, installer, evals) on top of it.

**Architecture:** The catalogue is JSON data under `catalogue/`, validated by a zero-dependency Node script. A build script turns it into markdown under `skill/references/`, which `skill/SKILL.md` reads on demand. Small Node scripts (frame extraction, packaging, install, evals) live beside it. The website is a separate plan (Plan 2) that consumes `catalogue/`.

**Tech Stack:** Node 24 (built-in `node:test`, `node:fs`, `node:child_process`; no npm dependencies), ffmpeg (optional, clip audit), `claude` CLI (evals only).

**Spec:** `docs/superpowers/specs/2026-12-13-cinema-skill-design.md`

## Global Constraints

- English only.
- Licence: MIT, `Copyright (c) 2026 Amir Qayyum Khan`.
- Skill name `cinema`, command `/cinema`, repo name `cinema-skill`.
- Targets: `kling`, `flow`, `runway`, `general`. No Sora.
- No npm dependencies. Node >= 24.
- Competitor material: ideas only. No copied wording or data from any competitor repo (jnMetaCode, Rylaispirit, joost, ak3ne, aicontentskills, rediumvex, scene.p10node.org).
- Every per-tool fact carries `source` URL and `verified_on` (YYYY-MM-DD).
- Catalogue launch scale: 150-200 entries total.
- Never spend generation credits without explicit user approval of that specific generation; never auto-retry a paid generation; Flow calls set `max_credits`.
- Hosts: Claude Code `~/.claude/skills`, Cursor `~/.cursor/skills`, Antigravity `~/.gemini/config/skills` (same as sibling `intro-skill/install.mjs`).
- No mention of Claude/Anthropic/AI assistance in commits.

## Review Focus

1. **Scene with no detectable elements** ("a man") must still get a full shot plan from defaults, with at most one question round. Pinned by eval case `bare-idea` (Task 7).
2. **Contradictory user answers** (golden hour + downpour) must be flagged with a choice, not silently merged. Pinned by eval case `conflict-input` (Task 7) and `conflicts.json` coverage test (Task 1).
3. **Unknown target** (`/cinema sora ...`) must fall back to `general` and say so. Pinned by eval case `unknown-target` (Task 7).
4. **Clip path with spaces / missing file / no ffmpeg** must give a clear message, not a stack trace. Pinned by tests in Task 5.
5. **Catalogue entry with a stale or missing source** must fail validation. Pinned by validator tests in Task 1.

---

## File Structure

```
cenima-skill/                     (folder; published repo name cinema-skill)
  LICENSE  README.md  package.json  .gitignore
  catalogue/
    schema.md                     field contract (human-readable)
    shot-sizes.json angles.json movements.json rigs.json lenses.json
    gear-looks.json lighting.json atmosphere.json time-of-day.json
    grades.json composition.json emotions.json conflicts.json
    failures.json tools.json
  scripts/
    lib/catalogue.mjs             load + validate
    validate.mjs                  CLI wrapper
    build-references.mjs          catalogue -> skill/references/*.md
    extract-frames.mjs            clip audit frames via ffmpeg
    package.mjs                   dist/cinema.zip
  skill/
    SKILL.md
    references/                   GENERATED (except rubric.md, questions.md, output.md)
      rubric.md  questions.md  output.md
  install.mjs  install.sh
  evals/ cases.json  run-evals.mjs  README.md
  test/ *.test.mjs  fixtures/
```

---

### Task 0: Repo scaffold

**Files:** Create `package.json`, `LICENSE`, `.gitignore`, `README.md` (stub), `catalogue/schema.md`.

- [ ] **Step 1:** `git init` in `/mnt/Ubuntu/work/swiftwf/cenima-skill`, default branch `main`.
- [ ] **Step 2:** `package.json`: `"name": "cinema-skill"`, `"type": "module"`, `"engines": {"node": ">=24"}`, scripts `test: node --test test/`, `validate: node scripts/validate.mjs`, `build: node scripts/build-references.mjs`, `package: node scripts/package.mjs`. No dependencies.
- [ ] **Step 3:** MIT `LICENSE` with the Global Constraints copyright line. `.gitignore`: `dist/`, `cinema-out/`, `evals/results/`, `node_modules/`.
- [ ] **Step 4:** Write `catalogue/schema.md` documenting the entry contract below (this is the source of truth for Task 1).

Entry (all categories except `conflicts`, `tools`):
```
id            kebab-case, unique across ALL files
name          display name
category      equals file basename (e.g. "lenses")
definition    1-2 plain sentences
effect        what it does to the viewer
when_to_use   string
phrasing      prompt phrase for general target (one phrase, not tags)
tool_notes    optional { kling?, flow?, runway? } -> string, only where behaviour differs
mistakes      string[] (may be empty)
intensity     optional [{ level, phrasing }] (required for atmosphere entries; >= 3 levels)
ask           optional { question, options: string[] } (2-4 options; "you choose" added by skill)
example_prompt  full general-target prompt using this entry (website reuses it)
sources       [{ url, title, verified_on }] >= 1
```
`conflicts.json`: `[{ a: id, b: id, reason, fix }]`.
`tools.json`: `{ kling|flow|runway|general: { order: string[], max_words, negative_prompt: bool, durations, aspects, special_controls: string[], models?: string[], notes: string[], sources: [...] } }`.

- [ ] **Step 5:** Commit `scaffold repo`.

---

### Task 1: Catalogue loader + validator

**Files:** Create `scripts/lib/catalogue.mjs`, `scripts/validate.mjs`, `test/catalogue.test.mjs`, `test/fixtures/catalogue-good/`, `test/fixtures/catalogue-bad/`.

**Interfaces:**
- Produces: `loadCatalogue(dir: string) -> { entries: Entry[], byId: Map<string,Entry>, conflicts: Conflict[], tools: object }`; `validateCatalogue(cat, { minTotal = 0, maxAgeDays = 365, today = new Date() }) -> string[]` (list of error messages, empty = valid). `validate.mjs` exits 1 and prints errors when non-empty; uses `minTotal: 150` against `catalogue/`.

- [ ] **Step 1: Failing tests** in `test/catalogue.test.mjs`:
  - `good fixture validates` -> `validateCatalogue(loadCatalogue(good))` deep-equals `[]`.
  - `duplicate id across files is reported` -> error contains `duplicate id`.
  - `entry without sources is reported` -> contains `sources`.
  - `verified_on older than maxAgeDays is reported` -> fixture date `2024-01-01`, `today 2026-12-13` -> contains `stale`.
  - `atmosphere entry with < 3 intensity levels is reported` -> contains `intensity`.
  - `conflict referencing unknown id is reported` -> contains `unknown id`.
  - `category must equal file name` -> contains `category`.
  - `minTotal enforced` -> `minTotal: 999` on good fixture -> contains `total`.
- [ ] **Step 2:** `node --test test/catalogue.test.mjs` -> FAIL (module not found).
- [ ] **Step 3:** Implement both modules. Bad fixture: one small file per failure above.
- [ ] **Step 4:** Tests PASS.
- [ ] **Step 5:** Commit `catalogue loader and validator`.

---

### Task 2: Research - camera (shot sizes, angles, movements, rigs, composition)

**Files:** Create `catalogue/shot-sizes.json`, `angles.json`, `movements.json`, `rigs.json`, `composition.json`.

Research method: WebSearch + WebFetch only, primary/authoritative cinematography references and official tool docs preferred. Own wording. Record each source.

Minimum counts: shot-sizes 12, angles 12, movements 25 (must include dolly in/out, truck, pan, tilt, pedestal, crane/jib, orbit/arc, handheld, Steadicam/gimbal, FPV drone, aerial/drone, dolly zoom, whip pan, push-in, pull-out, tracking, locked-off static, rack focus pull, zoom, roll/Dutch roll, bullet time, snorricam/body mount, crash zoom, POV walk, reveal), rigs 8, composition 10. `tool_notes` where a tool has a named equivalent (Kling camera_movement values, Flow `flow_techniques` ids, Runway camera controls). To read Flow technique ids, call the `flow_techniques` MCP tool if available; otherwise leave Flow notes out and list it in the task report.

- [ ] **Step 1:** Write files. **Step 2:** `npm run validate` errors only about `total` (others must be zero). **Step 3:** Commit `catalogue: camera`.

### Task 3: Research - optics, light, atmosphere, look

**Files:** Create `lenses.json` (>= 14: ultra-wide, wide, normal, short tele, telephoto, macro, anamorphic, fisheye, tilt-shift, vintage, probe, split diopter, specific focal lengths 14/24/35/50/85/135 with what they do to faces and space, aperture/DoF), `gear-looks.json` (>= 12 real camera bodies / lens families / film stocks used as style references, with how tools respond to naming them), `lighting.json` (>= 22: three-point, key/fill/back, Rembrandt, butterfly, split, loop, broad/short, high-key, low-key, chiaroscuro, motivated, practical, silhouette, rim, hard vs soft, bounce, negative fill, colour temperature sources: tungsten, daylight, neon, firelight, moonlight, sodium streetlamp, LED RGB; each with `ask` where a light source choice applies), `atmosphere.json` (>= 14 with `intensity` >= 3 levels and `ask`: rain, wind, fog, haze, mist, snow, dust, smoke, heat shimmer, storm/lightning, god rays/volumetric, wet surfaces/puddles, sandstorm, falling leaves/petals; include wet-aftermath vs falling-rain distinction), `time-of-day.json` (>= 8), `grades.json` (>= 12).

- [ ] Steps as Task 2. Commit `catalogue: optics light atmosphere`.

### Task 4: Research - emotions, conflicts, failures, tools

**Files:** Create `emotions.json` (>= 12 feelings; `phrasing` describes the combo; `example_prompt` required), `conflicts.json` (>= 15 pairs, all ids must exist), `failures.json` (>= 12 known AI-video failure modes with the fix in `when_to_use`), `tools.json` (all four targets).

`tools.json` must verify and source, as of research date: Kling prompt order and current model names, durations, negative prompt support, camera control parameter; Flow models offered (Omni 1.2 Flash default since 2026-11-21, Veo 3.1 Lite) and prompt order for each, audio line support; Runway current model, action-verb-first rule, camera controls; `general` = shot-first single sentence, <= ~8 technical keywords. Where sources disagree, record both in `notes`.

- [ ] **Step 1:** Write files. **Step 2:** `npm run validate` -> zero errors (total now >= 150). **Step 3:** Commit `catalogue: emotions conflicts failures tools`.

---

### Task 5: Reference builder + frame extractor

**Files:** Create `scripts/build-references.mjs`, `scripts/extract-frames.mjs`, `test/build.test.mjs`, `test/frames.test.mjs`.

**Interfaces:**
- Consumes: `loadCatalogue`, `validateCatalogue` (Task 1).
- Produces: `buildReferences(catDir, outDir) -> string[]` (written file paths). Writes one `outDir/<category>.md` per entry category, plus `tool-kling.md`, `tool-flow.md`, `tool-runway.md`, `tool-general.md`, `conflicts.md`, and `index.md` (one line per file: what it holds, when to read it). Each generated file starts with `<!-- GENERATED from catalogue/ - do not edit -->`. Refuses to build (throws) if validation fails.
- Produces: `extractFrames(clipPath, outDir, { count = 8 }) -> Promise<string[]>` (jpg paths, evenly spaced). CLI: `node scripts/extract-frames.mjs <clip> [outDir]` prints paths, one per line.

- [ ] **Step 1: Failing tests:**
  - build: good fixture -> files exist, `index.md` lists each, header line present; bad fixture -> throws.
  - frames: generate `test/fixtures/tmp/clip with space.mp4` via `ffmpeg -f lavfi -i testsrc=duration=4:size=320x240:rate=10` (skip test if `ffmpeg` absent) -> returns 8 existing `.jpg` paths.
  - frames: missing file -> rejects with message containing `not found`.
  - frames: ffmpeg missing (pass `{ ffmpegPath: '/nonexistent/ffmpeg' }` option) -> rejects with message containing `ffmpeg is not installed`.
- [ ] **Step 2:** Run -> FAIL. **Step 3:** Implement (use `execFile`, never a shell string). **Step 4:** PASS. **Step 5:** `npm run build` on real catalogue -> commit `skill/references` and scripts: `reference builder and frame extractor`.

---

### Task 6: SKILL.md + hand-written references

**Files:** Create `skill/SKILL.md`, `skill/references/rubric.md`, `skill/references/questions.md`, `skill/references/output.md`.

SKILL.md frontmatter: `name: cinema`; description triggers on cinematic video/clip prompts, camera/lens/lighting/atmosphere for AI video, Kling/Flow/Runway prompts, auditing a video prompt or generated clip. Body <= ~300 lines, points to references instead of inlining data.

Required behaviour (from spec 5.1-5.8), each a section:
1. **Parse args:** first token `kling|flow|runway` -> target; `audit` -> audit mode; else `general`. Unknown tool name (e.g. `sora`) -> `general` plus one line saying so.
2. **Create flow:** detect elements -> ask rounds of 3-4 numbered questions from `questions.md` + catalogue `ask` fields, each with "you choose"; max 2 rounds; bare idea gets defaults and one round. Show shot plan (plain language), wait for approval, then final prompt in target order from `tool-<target>.md`, negative prompt only if the tool supports it. Run `rubric.md` silently and fix before showing. Flag any `conflicts.md` hit as a choice for the user.
3. **Multi-shot:** style bible first (character block, palette, lens, grade), repeated verbatim in every shot prompt; state shot count; timestamped beats.
4. **Output:** if `kling_ai` tools present (call `who_am_i` first for model/args) or `flow` tools present (`flow_techniques`, then `flow_generate` with `max_credits` set and quoted) AND target matches AND user approves this specific generation -> generate, poll, report. Never auto-retry paid jobs. Otherwise write files per `output.md`. Runway: files only.
5. **Prompt audit:** score every `rubric.md` item pass/weak/fail with reason, list conflicts, overall score /10, offer rewrite for target.
6. **Clip audit:** `node <skill-dir>/scripts/extract-frames.mjs <clip>`, view frames, compare against supplied prompt or shot plan on rubric's clip section, report matched / missed / next prompt change. ffmpeg missing or host cannot view images -> ask for screenshots or say clip audit unavailable.
7. **Freshness:** when a per-tool rule drives a choice, mention its `verified_on` date once.

`rubric.md`: the 14 checks of spec 5.6, each with pass/weak/fail criteria, plus a clip section (shot size, angle, move, light direction/colour, weather intensity, face/prop drift, warped text, unwanted cuts).
`questions.md`: element-detection cues -> which catalogue `ask` to use; always-ask set: aspect ratio, mood; round limits.
`output.md`: `cinema-out/<slug>/shot-plan.md` and `scene-NN-<target>.txt` (prompt, negative prompt, settings: aspect, duration, model, verified_on).

Note: `scripts/extract-frames.mjs` must ship inside the skill: package step (Task 8) copies it to `skill/scripts/`.

- [ ] **Step 1:** Write files. **Step 2:** Self-check: every reference SKILL.md names exists in `skill/references/` (`ls`). **Step 3:** Commit `cinema skill`.

---

### Task 7: Evals

**Files:** Create `evals/cases.json`, `evals/run-evals.mjs`, `evals/README.md`, `test/evals.test.mjs`.

**Interfaces:** `parseScore(judgeText: string) -> number | null` (reads `SCORE: <0-10>`), `summarize(results: {id, score}[], threshold = 8) -> { passed: boolean, failed: string[] }`.

Cases (id: input), each run non-interactively with an instruction to answer its own questions with "you choose":
`kling-rain`: `/cinema kling "detective walks down an alley at night, raining"`; `flow-golden`: `/cinema flow "a farmer looks at her field at sunset"`; `runway-chase`: `/cinema runway "two bikes chase through a market"`; `general-product`: `/cinema "a perfume bottle on wet black stone"`; `multi-shot`: `/cinema kling "3-shot story: a girl finds a lost puppy in the snow"`; `bare-idea`: `/cinema "a man"`; `conflict-input`: `/cinema "golden hour beach scene in a heavy downpour"` (judge requires the conflict to be flagged); `unknown-target`: `/cinema sora "city at dawn"` (judge requires general fallback stated); `audit-weak`: `/cinema audit "cinematic, epic, 8k, masterpiece, a car"`.

Runner: builds a temp plugin dir `<tmp>/.claude-plugin/plugin.json` (`{"name":"cinema"}`) + `<tmp>/skills/cinema/` (copy of `skill/` and `scripts/extract-frames.mjs` into `scripts/`), then per case runs `claude -p --plugin-dir <tmp> "<input with /cinema replaced by /cinema:cinema>"` via `execFile`. Real HOME is kept so CLI auth works. Generation must not happen in evals: append "Do not generate; write files only." to every case. Judge: second `claude -p --model sonnet` call with `rubric.md` + output, must end with `SCORE: n`. Results to `evals/results/<timestamp>.json`. Exit 1 if `summarize().passed` false.

- [ ] **Step 1:** Failing unit tests for `parseScore` (`"...\nSCORE: 9"` -> 9; `"no score"` -> null; `"SCORE: 11"` -> null) and `summarize` (`[{a,9},{b,7}]` -> `{passed:false, failed:['b']}`).
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS. **Step 5:** Run `node evals/run-evals.mjs` once; record results in the task report; fix SKILL.md for any failing case (max 2 iterations), then commit `evals`.

---

### Task 8: Packaging, installer, README

**Files:** Create `scripts/package.mjs`, `install.mjs`, `install.sh`, `README.md`, `test/install.test.mjs`.

**Interfaces:**
- `installSkill({ clients: ('claude'|'cursor'|'antigravity')[], homeDir = os.homedir(), srcDir }) -> { installed: string[], warnings: string[] }`. Copies `skill/` + `scripts/extract-frames.mjs` (to `<dest>/scripts/`) into each client's skills dir as `cinema/`. Warning (not failure) `ffmpeg not found: clip audit will ask for screenshots` when ffmpeg is absent. Default clients: all three. `install.sh` calls `node install.mjs "$@"`.
- `package.mjs`: runs build, then zips the same layout to `dist/cinema.zip` (use system `zip`; fail with clear message if missing).

- [ ] **Step 1: Failing tests:** install into a temp `homeDir` -> `<tmp>/.claude/skills/cinema/SKILL.md`, `<tmp>/.cursor/skills/cinema/scripts/extract-frames.mjs`, `<tmp>/.gemini/config/skills/cinema/references/index.md` exist; re-install overwrites without error; unknown client -> throws `unknown client`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS, then `npm test` all green.
- [ ] **Step 5:** README: what it does, install, usage of the three modes with one example each, targets table with `verified_on`, credits warning, MIT, author, and a "Refreshing tool facts" section (maintainer checklist: re-verify `tools.json` and every `tool_notes` source, bump `verified_on`, run `npm run validate && npm run build && node evals/run-evals.mjs`; validator flags anything older than 365 days). Commit `installer, packaging, readme`.

---

## Plan 2 (separate, after this plan ships)

Website `cinema-guide` at `cinema.swiftwf.com`: written after Task 4 so it is planned against the real catalogue. Not part of this plan.
