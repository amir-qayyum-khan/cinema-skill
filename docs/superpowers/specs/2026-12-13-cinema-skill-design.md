# Cinema skill + cinematic guide website: design

Date: 2026-12-13
Status: approved by owner 2026-12-13

## 1. Intent

Content creators get flat, "default-camera" clips from AI video tools because their prompts describe *what* is in frame but not *how it is shot*. This project gives them two things:

1. **A skill** (for Claude Code, Cursor, Antigravity, same install model as the sibling `intro-skill`) that turns a plain scene idea into a cinematic, tool-specific prompt by adding shot size, camera angle, camera movement, lens and focal length, lighting, atmosphere/weather with intensity, and grade. It keeps the user in the loop with targeted questions, can generate the clip through a connected MCP tool, and can audit both prompts and generated clips.
2. **A website** (separate project, GitHub Pages) that teaches creators cinematic language for AI video: angles, lenses, camera, light, atmosphere, and how each AI tool wants them phrased.

Both sit on **one researched catalogue** so the skill and the site never disagree.

The owner will publish both (skill repo + GitHub Pages site) for other creators.

## 2. Goals, non-goals, anti-goals

**Goals**
- Research-backed catalogue of real cinematography vocabulary: shot sizes, angles, camera movements, rigs, lens types and focal lengths, real camera/lens "looks", lighting setups and light sources, atmosphere and weather with intensity levels, time of day, colour grades, emotion-to-technique map.
- Per-tool prompt formatting for `kling`, `flow` (Veo), `runway`, and `general`.
- Interactive questioning driven by what the scene contains (rain -> intensity, wind, wet ground vs falling rain; night -> light source; etc.).
- Two output paths, chosen at run time by the host LLM: generate via MCP (Kling or Flow) when connected and the user agrees, else write prompt files.
- Audit: (a) audit an existing prompt, (b) audit a generated clip.
- Website that is a better *guide* than existing references for AI creators specifically.

**Non-goals**
- No in-browser dry-run / prompt generator on the website (owner decision: no spend, no API keys).
- No paid proxy, no server, no backend for the site.
- No Sora target (OpenAI shut Sora down in 2026).
- No video editing of the user's existing footage.

**Anti-goals** (failure even if it technically works)
- Asking so many questions that the user gives up. Questions must be few, relevant, and skippable.
- Spending the user's generation credits without an explicit yes, every time.
- Tag-soup prompts ("cinematic, 8k, epic, masterpiece") that competitors already produce.
- Copying competitor text. Ideas are fine; wording and data must be our own.
- Skill and website drifting apart in vocabulary or rules.

## 3. Competitor findings (recon done 2026-12-13)

Skills: jnMetaCode/ai-shortfilm-prompts (606 stars, MIT), Rylaispirit/cinematic-video-prompt-skill (240 stars, MIT), joost/ai-camera-shots, ak3ne/camera-lens-library (no license: reuse nothing), aicontentskills prompt-enhancer + storyboard (MIT), rediumvex (Seedance only).
Site: scene.p10node.org (158 techniques, 3D simulations, camera Lab, emotion "Intents").

**Gaps none of them fill (our differentiators)**
1. Interactive questioning with intensity levels for weather/atmosphere.
2. Real per-tool formatting (they are all "model-agnostic").
3. Generation through MCP.
4. Clip audit.
5. A guide site focused on AI cinematography (Scene has no AI prompting, no weather/atmosphere section, no real gear looks, no multi-shot consistency).

**Lessons adopted into the skill rules**
1. Decide every axis per shot or the model defaults to eye-level, medium, centred, static, normal lens: distance, height/tilt, facing, lens + focus, movement, plus the join to the next shot.
2. Shot phrase first; one written sentence, not tags. "Cinematic" alone does nothing.
3. Describe what should be seen; avoid negations in the main prompt ("static camera, locked-off tripod", not "no movement"). Negatives only in a tool's negative-prompt field.
4. One camera move, one shot size, one main action per clip; about 8 technical keywords max (long lists get truncated).
5. Conflict rules: light vs weather vs time of day; style vs colour vs mood.
6. Known model failures: faces smear in wides, fine hand work glitches, text warps, rack focus unreliable, Dutch/fisheye get "corrected", water on lens reads as rain, unusual creatures need part-by-part description, emotions get overacted.
7. Timestamped beats for multi-beat clips; state shot count explicitly.
8. Style bible for multi-shot sequences: identical character block, palette, lens, grade repeated in every shot prompt.
9. Emotion table: feeling -> angle, light, move, colour.
10. Automated evals: real requests run through the skill, LLM judge scores against the checklist, regressions fail.

## 4. Approaches considered

### 4a. Per-tool targeting
- **Chosen: target argument with a `general` fallback.** User passes `kling`, `flow`, `runway`, or nothing (= `general`). Each target has a rules file. Trade-off: more files to maintain, but this is the main differentiator.
- Rejected: model-agnostic only (what every competitor does; no edge).
- Rejected: one skill per tool (duplicated catalogue, drift).

### 4b. Output path
- **Chosen: host LLM decides at run time.** If a Kling or Flow MCP tool is available and the user says yes, generate; otherwise write prompt text files. Runway is always file output (no MCP).
- Rejected: always write files (wastes the MCP advantage). Rejected: always generate (spends credits, fails without MCP).

### 4c. Audit
- **Chosen: both prompt audit and clip audit.** Owner decision.

### 4d. Website dry-run
- Considered: rule-based builder, bring-your-own Gemini key, proxy with owner's key.
- **Chosen: none.** Owner decision: no spend; site is a guide only.

### 4e. Source of truth
- **Chosen: one catalogue (structured data) generating both the skill's reference markdown and the website's content.** Rejected: hand-writing both (drift).

## 5. The skill

### 5.1 Invocation (proposed; builder may adjust flag names)
```
/cinema [kling|flow|runway] "<scene idea>"         create
/cinema audit "<prompt text>" [--target kling]     prompt audit
/cinema audit <path-to-clip.mp4> [--prompt file]   clip audit
```
No target = `general`.

### 5.2 Create flow (user stays in the loop)
1. Parse the idea; detect elements present (weather, time of day, location type, subjects, action, mood, number of shots).
2. Ask only about detected elements, in rounds of 3-4 questions. Each question shows numbered suggested answers plus "you choose". Examples:
   - Rain: drizzle / steady / downpour; falling rain vs wet aftermath.
   - Wind: still / light breeze / gusting / storm.
   - Fog/haze: density light / medium / thick; ground fog vs atmospheric haze.
   - Snow, dust, smoke, heat shimmer: intensity and direction.
   - Night/interior: light source (neon, single streetlamp, moonlight, firelight, practicals).
   - Mood: drives the emotion table.
   - Aspect ratio (16:9 / 9:16 / 1:1) and clip length if the target has limits.
3. Show a **shot plan** in plain language (shot size, angle, lens, move, light, atmosphere, grade, beats). User approves or changes.
4. Write the final prompt formatted for the target (5.4), plus negative prompt where the tool supports it.
5. Run the self-check (5.6) silently and fix before showing.
6. Output path (5.5).

Multi-shot ideas produce a style bible first, then one prompt per shot repeating the bible.

### 5.3 Catalogue coverage (research deliverable)
- Shot sizes; camera angles and heights; facing/POV.
- Camera movements (dolly, truck, pan, tilt, pedestal, crane, orbit/arc, handheld, Steadicam/gimbal, FPV drone, dolly zoom, whip pan, push-in/pull-out, etc.).
- Rigs and supports.
- Lens types (wide, normal, telephoto, macro, anamorphic, fisheye, tilt-shift, vintage), focal lengths and what each does to space and faces, aperture/depth of field.
- Real camera bodies, lens families and film stocks commonly used as style references, with how each tool responds to naming them.
- Lighting: setups (three-point, Rembrandt, butterfly, split, loop, high-key, low-key, chiaroscuro, motivated, practical, silhouette, rim/back), sources and colour temperatures, quality (hard/soft), modifiers.
- Atmosphere and weather with intensity scales: rain, wind, fog, haze, mist, snow, dust, smoke, heat shimmer, storm, god rays, wet surfaces.
- Time of day: golden hour, blue hour, midday, overcast, night, magic hour.
- Colour grade and looks (teal-orange, bleach bypass, film emulations, etc.).
- Composition basics.
- Emotion -> technique table.
- Conflict pairs.
- Per-tool facts: prompt order, length, camera vocabulary, negative-prompt support, duration/aspect limits, special controls (e.g. Kling camera_movement parameter, Runway Director mode). Every per-tool fact needs a cited source and a "verified on" date because these tools change fast.

Each entry: id, name, plain-language definition, what it does to the viewer, when to use, prompt phrasing, tool notes, common mistakes, sources.

### 5.4 Per-tool rules (initial findings, to be verified in research)
- **Kling:** subject + subject movement + scene, then camera language + lighting + atmosphere at the end; suits 5 s / 10 s clips.
- **Flow:** Flow's default video model has been Omni 1.2 Flash since 2026-11-21; Veo 3.1 Lite is also available. Rules must cover the Flow models actually offered, not only Veo. Veo: cinematography first, explicit audio line with quoted dialogue. Omni: research needed. The `flow` MCP also exposes `flow_techniques` (named camera techniques appended as exact phrases); the skill should map catalogue moves to those ids when generating through Flow.
- **Runway:** lead with an action verb (camera or subject motion); separate camera motion from subject motion.
- **General:** shot-first single sentence, works acceptably across tools.

### 5.5 Output
- **Generate:** only if a matching MCP tool is connected and the user explicitly approves the specific generation (cost stated if the tool exposes it). Never retry a paid generation automatically.
- **Files:** `cinema-out/<slug>/scene-01-<target>.txt` (prompt, negative prompt, settings) plus `shot-plan.md`. Exact folder name is the builder's call.

### 5.6 Self-check (also the prompt-audit rubric)
Concrete subject and action; one shot size; one camera move; lens stated when depth matters; light source and direction stated; atmosphere intensity stated when present; no light/weather/time conflict; style/colour/mood aligned; <= ~8 technical keywords; no negations in main prompt; aspect ratio set; target-tool order respected; known failure modes avoided (wide-shot faces, hand detail, on-screen text); multi-shot: style bible repeated.

### 5.7 Prompt audit
Score each rubric item (pass / weak / fail with reason), overall score, list of conflicts, then a rewrite for the chosen target. User decides whether to accept.

### 5.8 Clip audit
Extract frames from the clip (reuse the installed `watch` skill or ffmpeg), compare against the shot plan or supplied prompt: shot size, angle, move, lighting direction and colour, weather intensity, face/prop drift, warped text, unwanted cuts. Output: what matched, what missed, and the prompt change to try next. Requires the video file locally.

### 5.9 Packaging
Follow the sibling `intro-skill` layout: `SKILL.md`, `references/` (generated from the catalogue), `install.sh` + `install.mjs`, `dist/` zip, README, LICENSE. Multi-host: Claude Code, Cursor, Antigravity.

### 5.10 Evals
Small set of realistic cases (create per target, prompt audit, conflicting input). LLM judge scores output against 5.6. Run locally via the `claude` CLI; no API key required.

## 6. The website

### 6.1 Purpose
A guide that teaches content creators cinematic language for AI clips and how to phrase it per tool. No AI features, no keys, no backend.

### 6.2 Content (from the catalogue)
- Sections: Shot sizes, Angles, Camera movement, Lenses, Real gear looks, Lighting, Atmosphere & weather (with intensity), Time of day, Colour & grade, Composition, Emotion map ("I want it to feel..."), Per-tool guides (Kling, Flow/Veo, Runway), Common AI mistakes, Multi-shot consistency, Glossary.
- Each technique page: definition, why filmmakers use it, how to phrase it in a prompt (copyable example per tool), common mistakes.
- Copy-to-clipboard example prompts (static text, no generation).
- Visuals: example images generated in Google Flow with the newest Nano Banana model available there (owner asked for "Nano Banana 3"; on 2026-12-13 the Flow tool lists Nano Banana 2.1 and Nano Banana Pro, so use the newest one present at build time). Flow images cost 0 credits. Each technique gets a matched pair or set where useful (e.g. 24mm vs 85mm, hard vs soft light, drizzle vs downpour), generated from the catalogue's own example prompts so the page shows prompt and result together. Plus diagrams we draw ourselves. No film stills.
- Sample video clips: optional and costly (Flow video spends credits: Omni 1.2 Flash about 3 credits/s at 720p, a third at 360p). Only for a few hero examples, each batch approved by the owner with its credit quote first.
- Link to the skill repo.

### 6.3 Build
- Static site deployable to GitHub Pages; separate folder/repo from the skill.
- Design using installed `impeccable` and `emil-design-eng` skills (and other installed design/animation skills as useful). Goal: distinctive, cinematic look, fast, accessible, works on mobile.
- Static site generator vs plain HTML: builder's call, constrained to "free, static, GitHub Pages compatible, content generated from the catalogue".

## 7. Order of work
1. Research -> catalogue (with sources and dates).
2. Skill (+ evals).
3. Website.

## 8. Research method
Free sources only: web search and page fetching (no Perplexity; the available Perplexity connector cannot search). Prefer official tool docs and cinematography references; record source URL and date per fact; flag conflicting sources.

## 9. Decided by owner
- Website images: Google Flow + Nano Banana (newest available).
- Domain: owner's subdomain pattern (existing: dietflow.swiftwf.com, site.swiftwf.com). Proposed `cinema.swiftwf.com` (owner wrote `cenima.switfwf.com`; corrected spelling pending owner confirmation).
- Skill licence: MIT, copyright Amir Qayyum Khan. Free.
- Language: English only (skill and site).
- Per-tool target param with general fallback.
- Interactive intensity questions; keep user in the loop.
- LLM decides between MCP generation and text files.
- Both prompt audit and clip audit.
- Learn from competitors.
- Website is a guide; no dry run; no spend.
- Use impeccable / emil-design-eng style skills for the site.

## 10. Calls made by the designer after builder check (owner may override)
- **Fact freshness:** facts are baked into the catalogue with `source` and `verified_on` fields. The skill does not web-check at run time. A maintainer refresh checklist/script re-verifies per-tool facts; the skill tells the user the verified-on date when a per-tool rule matters.
- **MCP mapping:** Kling = `kling_ai` connector tools (`text_to_video`, `image_to_video`, `who_am_i` for model/argument discovery). Flow = `flow` MCP (`flow_generate`, `flow_techniques`, `flow_wait`; `flow_generate` quotes credits and enforces a `max_credits` cap, which the skill must set and show the user). `flow` is the only Google target. The skill detects tools by name at run time, calls the discovery tool first, maps aspect/duration/negative prompt/camera move to the tool's real parameters, and falls back to file output when the tool is absent or differs.
- **Clip audit dependency:** ffmpeg extracts frames (optional dependency, checked by installer with a warning, not a failure). If ffmpeg is missing or the host cannot view images, the skill asks the user for screenshots or reports clip audit as unavailable. The `watch` skill is not required.
- **Launch scale:** about 150-200 catalogue entries across all categories, each with definition, effect, when to use, general phrasing, and per-tool notes only where a tool behaves differently.
- **Evals:** Claude Code only; pass threshold 8/10 per case on the 5.6 rubric. Cursor/Antigravity get manual smoke tests.
- **Competitor material:** ideas only, no copied wording or data, even from MIT repos. Research notes record our own sources.
- **Repos:** two repos (owner asked for a separate website project). The catalogue lives in the skill repo; the site build copies a pinned version of the catalogue file. A check in the site build fails if the copy is older than the skill's catalogue version.

- **Names:** skill `cinema`, command `/cinema`, skill repo `cinema-skill`, website repo `cinema-guide`, site title "Cinema for AI creators" (working title).
- **Site content licence:** CC BY 4.0 for site text, so creators can share it; site code MIT.

## 11. Left to the builder
Flag names, catalogue file format, output folder naming, static site tooling, page layout and visual design within 6.3, eval case wording.
