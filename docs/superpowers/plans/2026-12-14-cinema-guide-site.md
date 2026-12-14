# Plan 2: `cinema-guide` Static Website Implementation Plan

- **Target repository:** `/mnt/Ubuntu/work/swiftwf/cinema-guide` (new standalone Git repo)
- **Sibling skill repository (catalogue source):** `/mnt/Ubuntu/work/swiftwf/cenima-skill` (`package.json` name: `cinema-skill`)
- **Production URL:** `https://cinema.swiftwf.com` (GitHub Pages custom domain; confirm spelling with owner before final DNS cutover)
- **Runtime & stack:** Node.js `>= 24` ESM (`"type": "module"`), **zero runtime or dev npm dependencies** (`node:fs`, `node:path`, `node:crypto`, `node:test`, `node:assert/strict`, `node:http`, `node:url`)
- **Hard constraints:** Free, 100% static HTML/CSS/JS, no backend, no AI features, no API keys, English only (`lang="en"`), site code MIT (Copyright Amir Qayyum Khan), site prose/data CC BY 4.0, no copied competitor text, no film stills
- **Build invariant:** Site builds from a pinned catalogue copy in `data/catalogue/` and **fails the build** if the pinned version is older than the skill repo's catalogue version or if file hashes drift

---

## Architecture & Directory Layout

```text
/mnt/Ubuntu/work/swiftwf/cinema-guide/
├── .github/
│   └── workflows/
│       ├── ci.yml                        # PR & push: drift check, unit tests, build, link & a11y checks
│       └── deploy.yml                    # main branch: build + GitHub Pages deploy
├── DESIGN.md                             # Visual system & motion spec produced via impeccable + emil-design-eng
├── LICENSE                               # MIT license for site code
├── LICENSE-CONTENT                       # CC BY 4.0 license for site text and catalogue prose
├── README.md                             # Local dev, catalogue sync, build, deploy instructions
├── package.json                          # Zero-dependency Node >= 24 ESM scripts
├── data/
│   ├── catalogue/                        # Pinned copy of all 15 JSON files from cinema-skill/catalogue/
│   │   ├── angles.json
│   │   ├── atmosphere.json
│   │   ├── composition.json
│   │   ├── conflicts.json
│   │   ├── emotions.json
│   │   ├── failures.json
│   │   ├── gear-looks.json
│   │   ├── grades.json
│   │   ├── lenses.json
│   │   ├── lighting.json
│   │   ├── movements.json
│   │   ├── rigs.json
│   │   ├── shot-sizes.json
│   │   ├── time-of-day.json
│   │   └── tools.json
│   ├── catalogue-manifest.json           # Pinned semver, sync timestamp, per-file SHA-256 checksums
│   ├── media-manifest.json               # Google Flow + Nano Banana generated image entries (0 credits)
│   └── prompt-overrides.json             # Optional validated per-tool prompt polish overrides keyed by entry id
├── scripts/
│   ├── sync-catalogue.mjs                # Copies catalogue from skill repo & writes catalogue-manifest.json
│   ├── check-catalogue-drift.mjs         # Fails if pinned copy is older than skill repo or corrupted
│   ├── build.mjs                         # Orchestrates drift check -> render HTML/CSS/JS/XML -> copy assets
│   ├── preview.mjs                       # Local zero-dep static HTTP server for dist/
│   ├── check-links.mjs                   # Crawls dist/ for broken internal links, anchors, assets, meta files
│   ├── check-a11y.mjs                    # Automated static HTML accessibility & mobile meta validator
│   └── generate-media-briefs.mjs         # Exports deterministic Flow/Nano Banana prompt queue from catalogue
├── src/
│   ├── config.mjs                        # Site metadata, category registry, repo URLs, CNAME constant
│   ├── catalogue.mjs                     # Typed loader, schema validator, index builders (byId, byCategory, conflictsById)
│   ├── semver.mjs                        # Pure semver parser & comparator (major.minor.patch[-pre])
│   ├── html.mjs                          # HTML escaping, safe template helpers, slug/URL builders
│   ├── prompt-formatter.mjs              # Deterministic General/Kling/Flow/Runway prompt builder + negation guard
│   ├── diagrams.mjs                      # Bespoke inline SVG diagrams (shot sizes, angles, FOV, lighting, intensity)
│   ├── layout.mjs                        # Shared HTML shell, header nav, breadcrumbs, footer, meta/OG tags
│   └── pages/
│       ├── home.mjs                      # /index.html
│       ├── techniques-index.mjs          # /techniques/index.html + /techniques/<category>/index.html
│       ├── technique-detail.mjs          # /techniques/<category>/<id>/index.html (one page per technique)
│       ├── tools.mjs                     # /tools/index.html + /tools/{kling,flow,runway}/index.html
│       ├── emotions.mjs                  # /emotions/index.html
│       ├── mistakes.mjs                  # /mistakes/index.html (failures.json + conflicts.json matrix)
│       ├── multi-shot.mjs                # /multi-shot/index.html (Style Bible + timestamped beats guide)
│       ├── glossary.mjs                  # /glossary/index.html (A-Z jump index of all catalogue terms)
│       ├── skill.mjs                     # /skill/index.html (/cinema skill overview + repo link + licences)
│       ├── not-found.mjs                 # /404.html
│       └── meta-files.mjs                # CNAME, .nojekyll, robots.txt, sitemap.xml, search-index.json
├── static/
│   ├── css/
│   │   ├── tokens.css                    # Design tokens (colours, typography, spacing, radii, elevation, motion)
│   │   ├── base.css                      # Reset, typography, focus rings, reduced-motion, mobile-native fixes
│   │   └── components.css                # Cards, prompt tabs, copy buttons, diagrams, tables, glossary, layout
│   ├── js/
│   │   └── site.js                       # Copy-to-clipboard, ARIA tabs, theme toggle, technique/glossary filter
│   └── assets/
│       ├── favicon.svg                   # Crisp monochrome/amber viewfinder mark
│       └── examples/                     # WebP comparison images generated via Google Flow + Nano Banana
├── test/
│   ├── fixtures/                         # Minimal valid & invalid catalogue fixtures for isolated unit tests
│   ├── semver.test.mjs
│   ├── catalogue.test.mjs
│   ├── drift.test.mjs
│   ├── prompt-formatter.test.mjs
│   ├── diagrams.test.mjs
│   ├── renderers.test.mjs
│   ├── links.test.mjs
│   └── a11y.test.mjs
└── dist/                                 # Gitignored build output deployed to GitHub Pages
```

---

## Core Data Interfaces (JSDoc Contracts)

All modules in `src/` and `scripts/` share these exact JSDoc typedefs (zero TypeScript build step required; type-checked by unit tests and runtime validators):

```js
/**
 * @typedef {{ url: string, title: string, verified_on: string }} SourceRef
 *
 * @typedef {{ level: string, phrasing: string }} IntensityLevel
 *
 * @typedef {{ question: string, options: string[] }} AskPrompt
 *
 * @typedef {{
 *   id: string,
 *   name: string,
 *   category: string,
 *   definition: string,
 *   effect: string,
 *   when_to_use: string,
 *   phrasing: string,
 *   tool_notes?: { kling?: string, flow?: string, runway?: string },
 *   mistakes: string[],
 *   intensity?: IntensityLevel[],
 *   ask?: AskPrompt,
 *   example_prompt: string,
 *   sources: SourceRef[]
 * }} CatalogueEntry
 *
 * @typedef {{ a: string, b: string, reason: string, fix: string }} ConflictEntry
 *
 * @typedef {{
 *   order: string[],
 *   max_words: number,
 *   negative_prompt: boolean,
 *   durations: Record<string, string> | string,
 *   aspects: string[],
 *   special_controls: string[],
 *   models?: string[],
 *   notes: string[],
 *   sources: SourceRef[]
 * }} ToolSpec
 *
 * @typedef {{
 *   skill_package_name: string,
 *   catalogue_version: string,
 *   synced_at: string,
 *   source_hint: string,
 *   file_count: number,
 *   entry_count: number,
 *   files: Record<string, string>
 * }} CatalogueManifest
 *
 * @typedef {{
 *   id: string,
 *   entry_id: string,
 *   variant_label: string,
 *   pair_group?: string,
 *   prompt_used: string,
 *   file: string,
 *   width: number,
 *   height: number,
 *   alt: string,
 *   model: string,
 *   generated_on: string
 * }} MediaManifestEntry
 *
 * @typedef {{
 *   manifest: CatalogueManifest,
 *   categories: Map<string, CatalogueEntry[]>,
 *   allEntries: CatalogueEntry[],
 *   byId: Map<string, CatalogueEntry>,
 *   emotions: CatalogueEntry[],
 *   failures: CatalogueEntry[],
 *   conflicts: ConflictEntry[],
 *   conflictsById: Map<string, Array<{ other: CatalogueEntry, reason: string, fix: string }>>,
 *   tools: { kling: ToolSpec, flow: ToolSpec, runway: ToolSpec, general: ToolSpec },
 *   mediaByEntryId: Map<string, MediaManifestEntry[]>,
 *   promptOverrides: Record<string, Partial<Record<'general' | 'kling' | 'flow' | 'runway', string>>>
 * }} SiteData
 */
```

---

## Phase 1: Repository Scaffold, Licences & Catalogue Drift Gate

### Task 1: Initialize `cinema-guide` repository, licences, and Node 24 package config
- [ ] Create directory `/mnt/Ubuntu/work/swiftwf/cinema-guide` and initialize Git (`git init -b main`).
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/.gitignore` ignoring `dist/`, `.DS_Store`, `*.log`, `.env*`.
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/LICENSE` with the full MIT License text (`Copyright (c) 2026 Amir Qayyum Khan`).
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/LICENSE-CONTENT` with the Creative Commons Attribution 4.0 International (CC BY 4.0) notice covering site text and catalogue documentation.
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/package.json` with zero dependencies:
  ```json
  {
    "name": "cinema-guide",
    "version": "0.1.0",
    "description": "Static cinematography guide for AI video creators, generated from the cinema-skill catalogue",
    "type": "module",
    "license": "MIT",
    "engines": { "node": ">=24" },
    "scripts": {
      "sync:catalogue": "node scripts/sync-catalogue.mjs",
      "check:drift": "node scripts/check-catalogue-drift.mjs",
      "build": "node scripts/build.mjs",
      "preview": "node scripts/preview.mjs",
      "check:links": "node scripts/check-links.mjs",
      "check:a11y": "node scripts/check-a11y.mjs",
      "media:briefs": "node scripts/generate-media-briefs.mjs",
      "test": "node --test test/*.test.mjs"
    }
  }
  ```
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/config.mjs` exporting:
  - `SITE_TITLE = "Cinema for AI Creators"`
  - `SITE_DOMAIN = "cinema.swiftwf.com"`
  - `SITE_URL = "https://cinema.swiftwf.com"`
  - `SKILL_REPO_URL = "https://github.com/swiftwf/cinema-skill"` (update owner org if different at publish time)
  - `DEFAULT_SKILL_DIR = "../cenima-skill"`
  - `TECHNIQUE_CATEGORIES` ordered array of 11 category descriptors (`shot-sizes`, `angles`, `movements`, `rigs`, `lenses`, `gear-looks`, `lighting`, `atmosphere`, `time-of-day`, `grades`, `composition`) with `{ slug, title, shortTitle, description, group }`.
  - `CATALOGUE_FILES` exact 15 JSON filenames.
- [ ] Verify: run `node --version` (must be `>= 24`) and `node -e "import('./src/config.mjs').then(m => console.log(m.TECHNIQUE_CATEGORIES.length, m.CATALOGUE_FILES.length))"` expecting `11 15`.
- [ ] Commit: `chore: scaffold cinema-guide zero-dependency repo and licences`.

### Task 2: TDD — Semver parser and comparator (`src/semver.mjs`)
- [ ] Write failing test `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/semver.test.mjs` covering:
  - `parseSemver("1.2.3")` -> `{ major: 1, minor: 2, patch: 3, prerelease: [] }`
  - `compareSemver("0.1.0", "0.2.0") < 0`
  - `compareSemver("0.2.0", "0.1.9") > 0`
  - `compareSemver("1.0.0-alpha.1", "1.0.0") < 0`
  - `compareSemver("0.1.0", "0.1.0") === 0`
  - Invalid strings throw `Error`.
- [ ] Run `node --test test/semver.test.mjs` and confirm failure (`ERR_MODULE_NOT_FOUND`).
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/semver.mjs` exporting `parseSemver(version)` and `compareSemver(a, b)`.
- [ ] Run `node --test test/semver.test.mjs` and confirm all assertions pass.
- [ ] Commit: `feat: add zero-dependency semver comparator`.

### Task 3: TDD — Catalogue loader, schema validator, and index builder (`src/catalogue.mjs`)
- [ ] Create minimal valid fixture set under `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/fixtures/valid-catalogue/` (all 15 JSON files, valid entries including one `atmosphere` entry with 3 `intensity` levels, one `conflicts.json` pair, valid `tools.json`, and `catalogue-manifest.json`).
- [ ] Write failing test `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/catalogue.test.mjs` testing `loadSiteData({ catalogueDir, manifestPath, mediaManifestPath, overridesPath, minEntries })`:
  - Loads all 11 technique categories, `emotions`, `failures`, `conflicts`, `tools`.
  - Indexes `byId` and `conflictsById` symmetrically (both `a -> b` and `b -> a`).
  - Rejects duplicate `id` across files.
  - Rejects `category` mismatch with filename.
  - Rejects `atmosphere` entry with `< 3` `intensity` levels.
  - Rejects `conflicts.json` entry pointing to an unknown `id`.
  - Rejects missing or non-ISO `verified_on` dates (`YYYY-MM-DD`).
  - Rejects missing required tools (`kling`, `flow`, `runway`, `general`) in `tools.json`.
- [ ] Run `node --test test/catalogue.test.mjs` and confirm failure.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/catalogue.mjs` exporting `loadSiteData(options)` and `validateCatalogueFiles(catalogueDir, options)`.
- [ ] Run `node --test test/catalogue.test.mjs` and confirm green.
- [ ] Commit: `feat: add catalogue loader and schema validator`.

### Task 4: TDD — Pinned catalogue sync & drift-failure gate (`scripts/sync-catalogue.mjs`, `scripts/check-catalogue-drift.mjs`)
- [ ] Write failing test `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/drift.test.mjs` using temp directories (`fs.mkdtempSync`) testing `checkCatalogueDrift({ pinnedDir, manifestPath, sourceSkillDir, strictSource })`:
  - **Passes** when pinned `catalogue_version === skill.version` and every file's SHA-256 matches both `catalogue-manifest.json` and the skill repo.
  - **Fails (returns `{ ok: false, errors }`)** when pinned `catalogue_version` (`0.1.0`) is **older** than skill repo `package.json` version (`0.2.0`).
  - **Fails** when versions match (`0.1.0` === `0.1.0`) but a JSON file in the skill repo has changed content (SHA-256 mismatch).
  - **Fails** when a pinned file in `data/catalogue/` was tampered with relative to `catalogue-manifest.json`.
  - **Fails** when `strictSource: true` and `sourceSkillDir` does not exist.
  - **Passes with warning** only when `strictSource: false` and `sourceSkillDir` is absent (e.g., standalone fork without sibling repo), while still validating internal manifest hashes and schema.
- [ ] Run `node --test test/drift.test.mjs` and confirm failure.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/scripts/check-catalogue-drift.mjs` exporting `checkCatalogueDrift(opts)` plus CLI entrypoint reading `--source <dir>` / `CINEMA_SKILL_DIR` / `CATALOGUE_UPSTREAM_PACKAGE_JSON_URL` and `--strict-source`, exiting with code `1` on any error.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/scripts/sync-catalogue.mjs` that:
  - Reads skill repo `package.json` and copies all 15 JSON files from `<skillDir>/catalogue/` into `data/catalogue/`.
  - Validates the copied catalogue via `validateCatalogueFiles(..., { minEntries: 150 })`.
  - Computes SHA-256 hashes for all 15 files and writes `data/catalogue-manifest.json`.
- [ ] Create empty initialized `/mnt/Ubuntu/work/swiftwf/cinema-guide/data/media-manifest.json` (`{ "version": 1, "items": [] }`) and `/mnt/Ubuntu/work/swiftwf/cinema-guide/data/prompt-overrides.json` (`{}`).
- [ ] Run `npm run sync:catalogue -- --source /mnt/Ubuntu/work/swiftwf/cenima-skill` and verify `data/catalogue/` holds all 15 JSON files and `data/catalogue-manifest.json` records `catalogue_version: "0.1.0"` and `entry_count >= 150`.
- [ ] Run `npm run check:drift -- --source /mnt/Ubuntu/work/swiftwf/cenima-skill --strict-source` and `node --test test/drift.test.mjs`; confirm both pass.
- [ ] Commit: `feat: add pinned catalogue sync and build-failing drift check`.

---

## Phase 2: Design Direction & Visual System (`impeccable` + `emil-design-eng`)

### Task 5: Establish visual direction and write `DESIGN.md` using design skills
- [ ] Read and apply the installed `impeccable` (`/home/amir/.gemini/skills/impeccable/SKILL.md`), `emil-design-eng` (`/home/amir/.agents/skills/emil-design-eng/SKILL.md`), and `mobile-native` (`/home/amir/.agents/skills/mobile-native/SKILL.md`) skills before authoring any CSS or layout templates.
- [ ] Author `/mnt/Ubuntu/work/swiftwf/cinema-guide/DESIGN.md` locking in concrete decisions (no generic SaaS cards or purple gradients):
  - **Aesthetic direction:** Editorial darkroom / cinema viewfinder reference manual. Deep warm-charcoal dark default (`#0E0F12` ground, `#16181D` surface, `#1F2229` elevated card, `#F2EFE9` high-contrast paper ink, `#A6A29A` secondary ink, `#E8A44C` tungsten-amber primary accent, `#5BC0BE` slate-cyan secondary technical accent, `#E05A4F` conflict/warning crimson) plus a calibrated daylight-script light theme (`#F7F4EE` ground, `#FFFFFF` surface, `#171614` ink, `#B46212` dark amber accent for `>= 4.5:1` contrast).
  - **Typography:** Zero-CLS font stack (editorial display serif/grotesk contrast for headings using local/system-safe or preloaded WOFF2 subset if self-hosted, crisp sans body at `1rem`/`1.65` line-height, technical monospace for focal lengths, camera metadata, copyable prompt blocks, and timecodes, `font-variant-numeric: tabular-nums`).
  - **Layout rhythm:** Max reading measure `68ch` for prose, `1200px` max grid container, 16:9 / 2.39:1 aspect-ratio visual frames with viewfinder corner registration marks used with restraint.
  - **Interaction & motion rules (from `emil-design-eng`):**
    - Copy button press feedback: `transform: scale(0.97)` on `:active`, `140ms cubic-bezier(0.23, 1, 0.32, 1)`, crisp icon crossfade (`Copy` -> `Copied`).
    - Tool prompt tabs: immediate keyboard switch (zero animation lag on arrow keys), sliding underline indicator `180ms ease-out` for pointer clicks.
    - All hover effects wrapped in `@media (hover: hover) and (pointer: fine)`.
    - `@media (prefers-reduced-motion: reduce)` disables transforms/transitions cleanly.
  - **Mobile-native rules:** `min-height: 100dvh`, `touch-action: manipulation` on interactive controls, `-webkit-tap-highlight-color: transparent`, minimum `44px x 44px` hit targets, `16px` minimum input font size to prevent iOS zoom, horizontal scroll-snap for tool tabs & tables with right-edge gradient cue.
- [ ] Verify contrast ratios of every foreground/background token pair mathematically (`>= 4.5:1` normal text, `>= 3:1` large text and borders) and record the verified table in `DESIGN.md`.
- [ ] Commit: `docs: define cinema-guide design system in DESIGN.md`.

### Task 6: Implement CSS tokens, base styles, and mobile/a11y primitives
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/static/css/tokens.css` defining `:root` (darkroom default), `[data-theme="light"]`, and `@media (prefers-color-scheme: light)` variables matching `DESIGN.md` verbatim.
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/static/css/base.css` implementing:
  - Box-sizing reset, semantic typography scale (`clamp()` fluid display titles), `.skip-link` visible on `:focus-visible`, high-contrast `2px solid var(--accent)` focus rings with `3px` offset.
  - Mobile-native safeguards (`100dvh`, `touch-action: manipulation`, `-webkit-tap-highlight-color: transparent`, `overflow-x: clip`).
  - `@media (prefers-reduced-motion: reduce)` override.
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/static/assets/favicon.svg` (crisp 32x32 viewfinder frame SVG in tungsten amber on dark charcoal).
- [ ] Verify: CSS files parse cleanly with balanced braces (checked in Task 22 test) and contain zero external `@import` or remote font CDNs that leak user telemetry.
- [ ] Commit: `feat: add design tokens, base styles, and viewfinder favicon`.

### Task 7: Implement component stylesheet (`static/css/components.css`)
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/static/css/components.css` styling:
  - Sticky translucent top navigation with mobile `<details>`/`<summary>` menu drawer (works even without JS).
  - Hero band, category grid cards, technique meta strip (category badge, verified-on date, conflict count).
  - Prompt workbench block: ARIA `tablist`, tool pills (`General`, `Kling`, `Flow`, `Runway`), `<pre><code>` wrapped prompt display, tactile `.copy-btn` with copied state, tool-specific note callout, negative-prompt callout (for Kling).
  - Visual comparison frame: side-by-side 16:9 matched pairs (stacks cleanly on `< 720px`) with explicit prompt caption underneath each frame, plus inline SVG diagram container.
  - Intensity ladder component for `atmosphere` entries (stepped visual bars + inline copy button per intensity level).
  - Emotion map filterable cards/table, conflict matrix cards, Style Bible copyable block, A–Z glossary jump bar (`position: sticky`), and site footer with skill link and MIT + CC BY 4.0 badges.
- [ ] Commit: `feat: add editorial component styles and responsive layouts`.

---

## Phase 3: Core Rendering Engine, Prompt Formatter & SVG Diagrams

### Task 8: TDD — HTML escaping and safe template helpers (`src/html.mjs`)
- [ ] Write failing test `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/renderers.test.mjs` (initial section) testing `escapeHtml`, `escapeAttr`, `techniqueUrl(entry)`, `categoryUrl(slug)`, `toolUrl(toolKey)`, and `formatIsoDate(iso)`.
  - Verifies `<`, `>`, `&`, `"`, `'` are escaped in text and attributes.
  - Verifies URLs are always root-relative with trailing slash (`/techniques/lighting/light-three-point/`).
- [ ] Run `node --test test/renderers.test.mjs` and confirm failure.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/html.mjs`.
- [ ] Run `node --test test/renderers.test.mjs` and confirm green.
- [ ] Commit: `feat: add HTML escaping and URL builder utilities`.

### Task 9: TDD — Deterministic per-tool prompt formatter (`src/prompt-formatter.mjs`)
- [ ] Write failing test `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/prompt-formatter.test.mjs` testing `buildToolPrompts(entry, tools, promptOverrides)`:
  - Returns an ordered array of 4 objects: `{ key: 'general' | 'kling' | 'flow' | 'runway', label, prompt, negativePrompt, note, verifiedOn, wordCount }`.
  - **`general`:** uses `entry.example_prompt` verbatim (trimmed, single clean paragraph).
  - **`kling`:** reorders/formats following `tools.kling.order` (subject & action first, camera/lighting/atmosphere appended), populates `negativePrompt` (since `tools.kling.negative_prompt === true`) using clean positive-only main prompt + concise negative prompt string, respects `tools.kling.max_words`, and includes `entry.tool_notes?.kling`.
  - **`flow`:** leads with cinematography phrase (`entry.phrasing`) + scene action + explicit ambient audio cue (per spec §5.4 Flow/Veo & Omni rules), `negativePrompt: null`, includes `entry.tool_notes?.flow`.
  - **`runway`:** leads with camera/subject motion verb (separating camera move from subject action per spec §5.4), `negativePrompt: null`, includes `entry.tool_notes?.runway`.
  - Respects optional curated overrides in `data/prompt-overrides.json` when present for `[entry.id][toolKey]`.
  - **Self-check invariant:** none of the 4 main `prompt` strings contain negation phrases (`/\bno\s+\w+/i`, `/\bwithout\b/i`, `/\bdo not\b/i`, `/\bavoid\b/i`) and none contain tag-soup filler (`8k`, `masterpiece`, `ultra realistic`).
  - Extracts `verifiedOn` from the latest `verified_on` in `tools[key].sources` (falling back to `entry.sources`).
- [ ] Run `node --test test/prompt-formatter.test.mjs` and confirm failure.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/prompt-formatter.mjs`.
- [ ] Run `node --test test/prompt-formatter.test.mjs` and confirm green across both fixture entries and the full real pinned catalogue (all `>= 150` entries).
- [ ] Commit: `feat: add deterministic per-tool prompt formatter with negation guard`.

### Task 10: TDD — Bespoke inline SVG cinematography diagrams (`src/diagrams.mjs`)
- [ ] Write failing test `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/diagrams.test.mjs` testing `renderEntryDiagram(entry)`:
  - Returns accessible `<svg viewBox="0 0 640 360" role="img" aria-labelledby="...">` with `<title>` and `<desc>` for supported categories:
    - `shot-sizes`: human silhouette framing crop box (ECU through EWS) derived from entry `id`.
    - `angles`: camera elevation arc and sightline vector relative to subject eye line (worm's-eye, low, eye-level, high, bird's-eye, Dutch tilt).
    - `movements`: top-down / side-elevation camera path with directional motion arrows (dolly, truck, pan, tilt, arc/orbit, crane, push-in, pull-out, handheld wave).
    - `lenses`: horizontal field-of-view cone + perspective compression indicator (ultra-wide, wide, normal, telephoto, macro, anamorphic 2.39:1 bars).
    - `lighting`: overhead studio floor plan showing subject, camera, key/fill/back/rim lamp cones and shadow falloff.
    - `atmosphere`: graduated intensity bar diagram rendered from `entry.intensity`.
    - `composition`: 16:9 viewfinder overlay (rule of thirds, golden ratio, leading lines, symmetry, frame-within-frame, headroom/lead room).
  - Returns `null` cleanly for categories without a geometric diagram (e.g. `gear-looks`, `grades`) without throwing.
  - Every generated SVG escapes entry titles/names safely.
- [ ] Run `node --test test/diagrams.test.mjs` and confirm failure.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/diagrams.mjs`.
- [ ] Run `node --test test/diagrams.test.mjs` and confirm green.
- [ ] Commit: `feat: add bespoke accessible inline SVG cinematography diagrams`.

### Task 11: TDD — Shared page layout shell (`src/layout.mjs`)
- [ ] Extend `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/renderers.test.mjs` to test `renderPage({ title, description, canonicalPath, activeNav, breadcrumbs, bodyHtml, siteData })`:
  - Renders `<!DOCTYPE html><html lang="en">`.
  - Includes `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<link rel="canonical" href="https://cinema.swiftwf.com...">`, Open Graph title/description/type tags, `<link rel="icon" href="/assets/favicon.svg">`.
  - Includes skip link `<a class="skip-link" href="#main-content">Skip to main content</a>` and `<main id="main-content">`.
  - Top navigation links to: `Techniques`, `Tools`, `Emotion Map`, `Mistakes`, `Multi-Shot`, `Glossary`, and `/cinema Skill` (plus external GitHub repo link and theme toggle button).
  - Includes persistent `#copy-status` polite ARIA live region (`role="status" aria-live="polite" class="sr-only"`).
  - Footer displays pinned catalogue version (`v0.1.0`), link to `cinema-skill` repo, MIT code licence, and CC BY 4.0 content licence.
  - Renders zero third-party script tags, zero analytics beacons, zero API keys.
- [ ] Run `node --test test/renderers.test.mjs` and confirm failure.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/layout.mjs`.
- [ ] Run `node --test test/renderers.test.mjs` and confirm green.
- [ ] Commit: `feat: add accessible editorial page shell and navigation layout`.

---

## Phase 4: Static Page Renderers

### Task 12: TDD — Home page (`src/pages/home.mjs`)
- [ ] Add tests to `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/renderers.test.mjs` verifying `renderHomePage(siteData)`:
  - Single `<h1>`, concise value proposition ("Stop getting default-camera AI clips").
  - Live catalogue stats computed from `siteData` (total techniques, categories, per-tool guides, conflict rules — no hardcoded numbers).
  - Visual category grid linking to all 11 `/techniques/<slug>/` pages.
  - Direct cards for Emotion Map (`/emotions/`), Per-Tool Guides (`/tools/kling/`, `/tools/flow/`, `/tools/runway/`), Common AI Mistakes (`/mistakes/`), Multi-Shot Consistency (`/multi-shot/`), Glossary (`/glossary/`).
  - Prominent `/cinema` Skill callout linking to `/skill/` and the GitHub skill repository.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/pages/home.mjs` and run tests until green.
- [ ] Commit: `feat: add home page renderer`.

### Task 13: TDD — Technique index & category pages (`src/pages/techniques-index.mjs`)
- [ ] Add tests to `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/renderers.test.mjs` verifying:
  - `renderTechniquesMasterIndex(siteData)` renders `/techniques/index.html` with a progressive-enhancement filter input (`data-filter-input`), category filter pills, and links to all 11 categories and every technique entry.
  - `renderCategoryPage(categoryMeta, entries, siteData)` renders `/techniques/<category>/index.html` listing every entry in that category with definition, quick prompt phrase, optional thumbnail (from `mediaByEntryId`), and link to `/techniques/<category>/<id>/`.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/pages/techniques-index.mjs` and run tests until green.
- [ ] Commit: `feat: add master technique index and per-category pages`.

### Task 14: TDD — One page per technique (`src/pages/technique-detail.mjs`)
- [ ] Add tests to `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/renderers.test.mjs` verifying `renderTechniquePage(entry, siteData)`:
  - Breadcrumb trail: `Home / Techniques / <Category> / <Entry Name>`.
  - Sections in clear reading order:
    1. **Definition** (`entry.definition`) + key general phrasing snippet with copy button.
    2. **Visual Reference**: renders matched Nano Banana image pair/set from `siteData.mediaByEntryId.get(entry.id)` (each showing `<figure>` with explicit `width`/`height`/`alt` and its exact prompt caption) AND/OR inline SVG diagram from `renderEntryDiagram(entry)`.
    3. **Why Filmmakers Use It**: viewer effect (`entry.effect`) + when to use (`entry.when_to_use`).
    4. **Intensity Scale** (rendered when `entry.intensity?.length > 0`, i.e., all `atmosphere` entries): stepped cards for each `{ level, phrasing }` with individual copy buttons.
    5. **Per-Tool Example Prompts**: accessible tablist (`General`, `Kling`, `Flow`, `Runway`) built via `buildToolPrompts`, each panel displaying copyable prompt text, optional negative prompt (Kling), tool-specific note (`entry.tool_notes[tool]`), verified-on date, and a `<button type="button" class="copy-btn" data-copy-text="...">`.
    6. **Common Mistakes**: bullet list from `entry.mistakes` (with sensible fallback note only if `entry.mistakes` is empty).
    7. **Conflicts With** (rendered when `siteData.conflictsById.get(entry.id)` is non-empty): links to each conflicting technique with `reason` and `fix`.
    8. **Sources**: list of `{ title, url, verified_on }` citations.
    9. **Previous / Next** navigation within the same category.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/pages/technique-detail.mjs` and run tests until green.
- [ ] Commit: `feat: add per-technique detail page renderer`.

### Task 15: TDD — Per-tool guides (`src/pages/tools.mjs`)
- [ ] Add tests to `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/renderers.test.mjs` verifying:
  - `renderToolsIndexPage(siteData)` renders `/tools/index.html` with a side-by-side comparison table of `Kling`, `Flow (Omni / Veo)`, `Runway`, and `General` (prompt order, max words, negative prompt support, aspect ratios, durations, verified-on dates).
  - `renderToolGuidePage(toolKey, siteData)` renders `/tools/kling/index.html`, `/tools/flow/index.html`, and `/tools/runway/index.html` directly from `tools.json`:
    - Numbered prompt-order formula (`order`) with a concrete copyable annotated example.
    - Technical limits card: `max_words`, `negative_prompt`, `durations` (handles both object map and string), `aspects`, `models`.
    - `special_controls` list (e.g., Kling `camera_control`, `prefer_multi_shots`, `omni_ref_video`; Flow `flow_techniques`, Omni 1.2 Flash vs Veo 3.1 Lite; Runway motion-verb lead & Director controls).
    - Operational `notes` and verified-on date banner with clickable `sources`.
    - "Technique-Specific Behaviours for `<Tool>`" table automatically collected from every catalogue entry that defines `entry.tool_notes[toolKey]`, linking to each technique page.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/pages/tools.mjs` and run tests until green.
- [ ] Commit: `feat: add per-tool guides for Kling, Flow, and Runway`.

### Task 16: TDD — Emotion map & Common AI mistakes pages (`src/pages/emotions.mjs`, `src/pages/mistakes.mjs`)
- [ ] Add tests to `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/renderers.test.mjs` verifying:
  - `renderEmotionsPage(siteData)` renders `/emotions/index.html` ("I want it to feel...") from `emotions.json`: filterable emotion cards with plain-language feeling, viewer effect, recommended visual language (`phrasing`), copyable per-tool example prompts, mistakes to avoid, and sources. Also ensures individual anchors (`id="<emotion.id>"`) exist so any conflict or glossary link resolves cleanly.
  - `renderMistakesPage(siteData)` renders `/mistakes/index.html` from BOTH `failures.json` (known AI model failure modes: wide-shot faces, fine hands, warped text, rack focus, Dutch/fisheye auto-correction, water-on-lens, creature anatomy, overacted emotions — each with explanation, phrasing fix, copyable example prompt, and anchor `id="<failure.id>"`) AND `conflicts.json` (filterable conflict-pair matrix linking `a` and `b` with `reason` and `fix`).
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/pages/emotions.mjs` and `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/pages/mistakes.mjs` and run tests until green.
- [ ] Commit: `feat: add emotion map and common AI mistakes pages`.

### Task 17: TDD — Multi-shot consistency, Glossary, Skill & 404 pages (`src/pages/multi-shot.mjs`, `src/pages/glossary.mjs`, `src/pages/skill.mjs`, `src/pages/not-found.mjs`)
- [ ] Add tests to `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/renderers.test.mjs` verifying:
  - `renderMultiShotPage(siteData)` renders `/multi-shot/index.html` covering:
    - Why multi-shot clips drift and the **Style Bible** rule (repeat identical character description, wardrobe, palette, lens, lighting rig, and grade verbatim in every shot).
    - Copyable **Style Bible Template** block.
    - Worked 3-shot sequence example (Establishing Wide -> Over-the-Shoulder Medium -> Tight Close-Up) showing the repeated Style Bible + shot join + copyable prompts.
    - Timestamped multi-beat clip structure (`[0s-3s]`, `[3s-6s]`, `[6s-10s]`) and explicit shot count rule.
    - Tool-specific multi-shot capabilities pulled dynamically from `tools.json` (`kling`, `flow`, `runway`).
  - `renderGlossaryPage(siteData)` renders `/glossary/index.html`:
    - A–Z jump bar with active letters only, instant client filter input, every entry across all 11 technique categories + emotions + failures sorted alphabetically with one-line `definition`, category badge, and link to its exact page or anchor.
  - `renderSkillPage(siteData)` renders `/skill/index.html`:
    - Explains `/cinema` CLI/agent skill (interactive intensity questions, MCP generation for Kling/Flow, prompt audit, clip audit), usage examples (`/cinema kling "..."`, `/cinema audit "..."`), direct GitHub link to `cinema-skill`, and clear MIT + CC BY 4.0 licensing section.
  - `renderNotFoundPage(siteData)` renders `/404.html` with helpful navigation back to Home, Techniques, and Glossary.
- [ ] Implement `src/pages/multi-shot.mjs`, `src/pages/glossary.mjs`, `src/pages/skill.mjs`, and `src/pages/not-found.mjs` and run tests until green.
- [ ] Commit: `feat: add multi-shot consistency, glossary, skill, and 404 pages`.

### Task 18: TDD — Build orchestrator, sitemap, CNAME, search index & preview server
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/src/pages/meta-files.mjs` generating:
  - `dist/CNAME` -> `cinema.swiftwf.com\n`
  - `dist/.nojekyll` -> empty file (prevents GitHub Pages Jekyll processing)
  - `dist/robots.txt` -> `User-agent: *\nAllow: /\nSitemap: https://cinema.swiftwf.com/sitemap.xml\n`
  - `dist/sitemap.xml` -> valid XML listing every generated HTML URL with `<loc>` and `<lastmod>`
  - `dist/search-index.json` -> compact static index `[{ id, name, category, definition, url }]` for instant zero-backend client filtering
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/scripts/build.mjs`:
  1. Runs `checkCatalogueDrift` first — **aborts with exit code 1** if pinned catalogue is older than skill repo or corrupted.
  2. Loads validated `siteData` via `loadSiteData`.
  3. Cleans and recreates `dist/`.
  4. Renders all pages (Home, Techniques Master Index, 11 Category pages, 1 page per technique entry across all 11 categories, Tools Index + Kling/Flow/Runway guides, Emotion Map, Common Mistakes, Multi-Shot Consistency, Glossary, Skill, 404).
  5. Writes meta files (`CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `search-index.json`).
  6. Copies `static/` assets (`css/`, `js/`, `assets/`) into `dist/`.
  7. Prints concise build summary (page count, catalogue version, elapsed ms).
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/scripts/preview.mjs` serving `dist/` on `http://127.0.0.1:4173` using `node:http` with proper MIME types and `/404.html` fallback.
- [ ] Run `npm run build` and verify `dist/index.html`, `dist/CNAME`, `dist/sitemap.xml`, and `> 150` technique pages exist.
- [ ] Commit: `feat: add static build pipeline, sitemap, CNAME, and local preview server`.

---

## Phase 5: Client Interactivity, Accessibility & Mobile Polish

### Task 19: Implement progressive-enhancement client script (`static/js/site.js`)
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/static/js/site.js` (vanilla ES module, zero dependencies, `< 4 KB` uncompressed) implementing:
  1. **Copy-to-clipboard** on all `[data-copy-text]` buttons:
     - Uses `navigator.clipboard.writeText(text)` with fallback hidden `<textarea>` + `document.execCommand("copy")` when Clipboard API is unavailable.
     - Sets `data-copied="true"` for `1800ms`, swaps visible label (`Copy prompt` -> `Copied`), announces `"Copied <label> prompt to clipboard"` in `#copy-status`.
  2. **Accessible ARIA tool tabs** (`[data-tabs]`):
     - Supports click + keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`) following WAI-ARIA Authoring Practices (`aria-selected`, roving `tabindex="0" / "-1"`, `hidden` attribute on inactive `tabpanel`).
     - Persists last selected tool (`kling` / `flow` / `runway` / `general`) in `localStorage` (wrapped in `try/catch`) so navigating across techniques remembers the creator's preferred AI tool.
  3. **Instant client-side filter** (`[data-filter-input]` on `/techniques/` and `/glossary/`):
     - Filters `[data-filter-item]` cards/rows by text match and category chip, updates live result count (`aria-live="polite"`), shows a clean empty state with a "Clear filter" button when zero items match.
  4. **Theme toggle** (`[data-theme-toggle]`):
     - Switches `document.documentElement.dataset.theme` between `dark` and `light`, persists preference in `localStorage`, updates `aria-pressed`.
- [ ] Add inline `<script>` snippet in `src/layout.mjs` `<head>` (3 lines, before CSS paint) to restore saved `data-theme` without dark/light flash.
- [ ] Commit: `feat: add zero-dependency copy-to-clipboard, ARIA tabs, filter, and theme toggle`.

### Task 20: Visual, mobile, and motion audit via browser / DevTools
- [ ] Start `npm run preview` locally and inspect representative pages (`/`, `/techniques/lighting/light-three-point/`, `/techniques/atmosphere/<rain-id>/`, `/tools/kling/`, `/emotions/`, `/mistakes/`, `/multi-shot/`, `/glossary/`) at desktop (`1440x900`) and mobile (`390x844` and `320x568`) viewports using Chrome DevTools (`chrome-devtools`, `a11y-debugging`, `fix-layout-shift` skills).
- [ ] Verify and fix any issues with:
  - Cumulative Layout Shift (`CLS = 0.00` on load and tab switch).
  - Horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth` at `320px`).
  - Keyboard-only navigation from skip link -> nav -> tool tabs -> copy button -> footer.
  - Copy-to-clipboard feedback and screen-reader live region text.
  - `prefers-reduced-motion: reduce` behavior.
- [ ] Commit: `fix: polish responsive layout, focus order, and zero-CLS spacing`.

---

## Phase 6: Automated Link Checker & Accessibility Verification Tests

### Task 21: TDD — Internal link, anchor, and asset checker (`scripts/check-links.mjs` + `test/links.test.mjs`)
- [ ] Write failing test `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/links.test.mjs` testing `checkDistLinks(distDir)`:
  - Reports broken internal `href` (missing file in `dist/`).
  - Reports broken `#fragment` anchor (missing `id="..."` in target HTML).
  - Reports broken `src` (missing CSS/JS/image asset in `dist/`).
  - Reports missing required GitHub Pages root files (`CNAME`, `.nojekyll`, `404.html`, `robots.txt`, `sitemap.xml`).
  - Reports invalid `CNAME` content (must equal `cinema.swiftwf.com`).
  - Passes on a valid fixture `dist/` AND passes on the real built `dist/`.
- [ ] Run `node --test test/links.test.mjs` and confirm failure.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/scripts/check-links.mjs` exporting `checkDistLinks(distDir)` plus CLI runner exiting non-zero on any failure.
- [ ] Run `npm run build && npm run check:links && node --test test/links.test.mjs` and confirm 0 broken links across all generated pages.
- [ ] Commit: `test: add internal link, anchor, and Pages artifact checker`.

### Task 22: TDD — Static accessibility, security & mobile HTML validator (`scripts/check-a11y.mjs` + `test/a11y.test.mjs`)
- [ ] Write failing test `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/a11y.test.mjs` testing `checkDistA11y(distDir)` across every generated HTML file:
  - Every page has `<html lang="en">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, non-empty `<title>`, skip link, `<main id="main-content">`, and exactly one `<h1>`.
  - Every `<img>` has non-empty `alt`, numeric `width`, and numeric `height` (zero CLS).
  - Every inline `<svg>` with `role="img"` has `<title>` and `aria-labelledby`.
  - Every `<button>` has an explicit `type` attribute (`button` or `submit`) and non-empty accessible name (text or `aria-label`).
  - Zero occurrences of external API keys, `fetch("http`, or third-party tracking scripts across all HTML/JS files.
  - Balanced braces across all CSS files in `dist/css/`.
- [ ] Run `node --test test/a11y.test.mjs` and confirm failure.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/scripts/check-a11y.mjs` exporting `checkDistA11y(distDir)` plus CLI runner.
- [ ] Run `npm run check:a11y && npm test` and confirm 100% pass.
- [ ] Commit: `test: add automated accessibility, mobile meta, and static security checks`.

---

## Phase 7: Visual Assets Pipeline (Google Flow + Newest Nano Banana — 0 Credits)

> **Policy:** All photographic/cinematic example plates are generated strictly via **Google Flow** using the **newest Nano Banana image model available at generation time** (0 credits; inspect Flow's model list first and pick the newest Nano Banana variant present). **Zero film stills. Zero copyrighted movie frames.** Every generated image uses the catalogue's own `example_prompt` / `intensity` prompt so readers see the exact prompt paired with its visual result.

### Task 23: TDD — Media brief exporter & manifest validator (`scripts/generate-media-briefs.mjs`)
- [ ] Write failing test in `/mnt/Ubuntu/work/swiftwf/cinema-guide/test/catalogue.test.mjs` (new describe block) verifying `validateMediaManifest(mediaManifest, byId, staticDir)`:
  - Every `entry_id` exists in the pinned catalogue.
  - Every `file` starts with `/assets/examples/` and exists on disk in `static/`.
  - `width > 0`, `height > 0`, non-empty `alt`, non-empty `prompt_used`, `model` matches `/nano\s*banana/i`, and `generated_on` matches `YYYY-MM-DD`.
  - Rejects film-still attributions or external hotlinked URLs (`http://` / `https://` in `file`).
- [ ] Implement `validateMediaManifest` in `src/catalogue.mjs` and call it during `npm run build`.
- [ ] Implement `/mnt/Ubuntu/work/swiftwf/cinema-guide/scripts/generate-media-briefs.mjs` which outputs `/mnt/Ubuntu/work/swiftwf/cinema-guide/data/media-briefs.json` (gitignored or committed reference queue) prioritizing high-impact matched comparison sets first:
  - **Batch 1 (Matched Pairs / Hero Comparisons, ~24 images):**
    - Shot sizes: `extreme-close-up` vs `close-up` vs `medium-shot` vs `wide-shot` (same subject anchor)
    - Angles: `low-angle` vs `eye-level` vs `high-angle` vs `dutch-angle`
    - Lenses: `24mm` wide vs `50mm` normal vs `85mm` telephoto vs `anamorphic`
    - Lighting: `hard-light` vs `soft-light`, `high-key` vs `low-key`, `rembrandt` vs `silhouette`
    - Atmosphere intensity sets: `rain` (drizzle / steady / downpour), `fog` (light / medium / thick)
    - Time of day: `golden-hour` vs `blue-hour` vs `midday` vs `night`
  - **Batch 2 (Remaining technique entries):** generated from each entry's `example_prompt` using a consistent aspect ratio (`16:9`, except anamorphic `21:9` where appropriate).
- [ ] Run `npm run media:briefs` and `npm test`; confirm clean export and green tests.
- [ ] Commit: `feat: add Flow/Nano Banana media manifest validator and brief generator`.

### Task 24: Generate Batch 1 matched-pair visuals in Google Flow (0 credits) and wire into site
- [ ] Verify active model in Google Flow and confirm the newest Nano Banana image model is selected at **0 credits** per image.
- [ ] Generate Batch 1 matched-pair images from `data/media-briefs.json` using each entry's exact catalogue prompt (keep subject consistent within each comparison group so the camera/light/lens difference is unmistakable).
- [ ] Optimize images locally to WebP (`max-width: 1200px`, quality `82`, target `< 140 KB` per image) and save under `/mnt/Ubuntu/work/swiftwf/cinema-guide/static/assets/examples/<entry-id>.webp` (or `<entry-id>-<level>.webp` for intensity sets).
- [ ] Record every generated file in `/mnt/Ubuntu/work/swiftwf/cinema-guide/data/media-manifest.json` with exact `width`, `height`, `prompt_used`, descriptive `alt`, `model` (exact Nano Banana model name used), and `generated_on`.
- [ ] Run `npm run build && npm run check:links && npm run check:a11y` to confirm every image renders cleanly in matched pairs with zero missing alt/dimensions and zero CLS.
- [ ] Commit: `assets: add Batch 1 Google Flow Nano Banana comparison plates`.

### Task 25: Expand Nano Banana visual coverage to remaining technique pages (0 credits)
- [ ] Generate remaining technique images in Google Flow (newest Nano Banana model, 0 credits) in category batches (`shot-sizes`, `angles`, `lenses`, `lighting`, `atmosphere`, `time-of-day`, `grades`, `gear-looks`, `composition`).
- [ ] Optimize to WebP (`<= 1200px` wide) under `static/assets/examples/` and append verified entries to `data/media-manifest.json`.
- [ ] Re-run `npm run build && npm run check:links && npm run check:a11y`.
- [ ] Commit per category batch: `assets: add Nano Banana visuals for <category>`.

---

## Phase 8: GitHub Pages Deployment, CNAME & CI Workflows

### Task 26: Add GitHub Actions CI & GitHub Pages deployment workflows
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/.github/workflows/ci.yml`:
  - Triggers on `pull_request` and `push` (all branches).
  - Checks out `cinema-guide` and (when repository variable `SKILL_REPO` is configured, e.g. `swiftwf/cinema-skill`) checks out the skill repo into `../cenima-skill` so `--strict-source` drift check runs automatically in CI.
  - Uses `actions/setup-node@v4` with `node-version: '24'`.
  - Runs: `npm test`, `npm run check:drift`, `npm run build`, `npm run check:links`, `npm run check:a11y`.
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/.github/workflows/deploy.yml`:
  - Triggers on `push` to `main` and `workflow_dispatch`.
  - Sets `permissions: { contents: read, pages: write, id-token: write }` and `concurrency: { group: pages, cancel-in-progress: false }`.
  - Runs full verification (`npm test`, `npm run check:drift`, `npm run build`, `npm run check:links`, `npm run check:a11y`).
  - Uploads `dist/` with `actions/upload-pages-artifact@v3` and deploys with `actions/deploy-pages@v4`.
- [ ] Create `/mnt/Ubuntu/work/swiftwf/cinema-guide/README.md` documenting:
  - Architecture (zero-dependency Node 24 generator + pinned catalogue).
  - Commands (`sync:catalogue`, `check:drift`, `build`, `preview`, `test`, `check:links`, `check:a11y`).
  - DNS setup for `cinema.swiftwf.com` (`CNAME` record `cinema` -> `<github-user-or-org>.github.io`, enable "Enforce HTTPS" in GitHub Pages settings).
  - Licences (MIT for code, CC BY 4.0 for content).
- [ ] Commit: `ci: add GitHub Actions verification and GitHub Pages deploy workflows`.

### Task 27: Publish repository and verify live GitHub Pages deployment
- [ ] Confirm final subdomain spelling with owner (`cinema.swiftwf.com` vs any change) before updating DNS.
- [ ] Create the remote GitHub repository `cinema-guide`, push `main`, configure GitHub Pages source to **GitHub Actions**, and set custom domain `cinema.swiftwf.com` with **Enforce HTTPS**.
- [ ] Verify the live deployment returns `200 OK` on `/`, `/techniques/`, `/tools/kling/`, `/tools/flow/`, `/tools/runway/`, `/emotions/`, `/mistakes/`, `/multi-shot/`, `/glossary/`, `/skill/`, `/sitemap.xml`, and `404` on `/does-not-exist/`.

---

## Out-of-Scope Task (Owner Credit Gate Required)

### Task 28: [OUT OF SCOPE — REQUIRES OWNER CREDIT APPROVAL] Optional Hero Video Clips
- [ ] **HARD GATE — DO NOT EXECUTE WITHOUT EXPLICIT OWNER APPROVAL:** Generating sample video clips in Google Flow spends credits (~3 credits/s at 720p on Omni 1.2 Flash, ~1 credit/s at 360p).
- [ ] **Pre-approval step (if owner later requests hero clips):**
  1. Propose a tiny candidate list (e.g., 3–5 camera-movement demos such as `dolly-zoom`, `orbit`, `whip-pan`, `handheld` where static images cannot show motion).
  2. Calculate and present the exact credit quote (`clips × duration_s × credits_per_s`) and `max_credits` cap to the owner.
  3. Wait for explicit written approval per batch; never auto-retry a failed paid generation.
- [ ] **Integration contract (only after approval):**
  - Save compressed MP4/WebM clips (`<= 2 MB`, muted, no autoplay, explicit poster image from Nano Banana) under `static/assets/clips/`.
  - Render `<video controls preload="none" muted playsinline poster="..." width="..." height="...">` with fallback caption and credit-free poster frame.

---

## Final Verification Checklist

Run in `/mnt/Ubuntu/work/swiftwf/cinema-guide` before marking Plan 2 complete:

```bash
npm run check:drift -- --source /mnt/Ubuntu/work/swiftwf/cenima-skill --strict-source
npm test
npm run build
npm run check:links
npm run check:a11y
```

Expected results:
- `check:drift` exits `0` (and exits `1` when tested against a bumped version in a temp skill repo).
- `npm test` exits `0` with all suites (`semver`, `catalogue`, `drift`, `prompt-formatter`, `diagrams`, `renderers`, `links`, `a11y`) passing.
- `npm run build` exits `0` and generates `dist/` containing `CNAME` (`cinema.swiftwf.com`), `.nojekyll`, `404.html`, `sitemap.xml`, `robots.txt`, all section pages, all per-tool guides, and one page per catalogue technique.
- `check:links` reports `0` broken internal links, `0` broken `#anchors`, `0` missing assets.
- `check:a11y` reports `0` accessibility, mobile-viewport, or static-security violations.
- `package.json` contains zero npm dependencies (`dependencies` and `devDependencies` absent).
