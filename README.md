# cinema-skill

A researched cinematography catalogue and the `/cinema` skill. It helps you write, plan and audit cinematic AI video prompts for Kling, Google Flow, Runway, or any text-to-video tool.

[![I Built a Cinema Skill for Claude Code: Real Camera Language for AI Video Prompts](https://img.youtube.com/vi/pB-3bgPdO_0/maxresdefault.jpg)](https://youtu.be/pB-3bgPdO_0)

Watch the walkthrough on YouTube: https://youtu.be/pB-3bgPdO_0
Browse the full cinematography guide: https://cinema.swiftwf.com/

## What it does

- Asks a few short questions, shows a plain-language shot plan, waits for your approval, then writes the prompt (shot size, angle, lens, movement, lighting, atmosphere, grade).
- Audits an existing prompt text and scores it.
- Audits a generated clip by extracting frames and comparing them to the prompt.
- Writes files by default. It generates through the Kling or Flow MCP tools only after you say yes to that specific generation.

The catalogue lives in `catalogue/` (JSON, validated by `npm run validate`). `npm run build` turns it into the markdown the skill reads from `skill/references/`.

## Install

Requires Node 24 or newer. ffmpeg is optional (clip audit; without it the skill asks for screenshots).

    ./install.sh                      # Claude Code, Cursor and Antigravity
    ./install.sh claude cursor        # chosen clients only
    node install.mjs --clients claude,antigravity

| Client | Install path |
|---|---|
| claude | `~/.claude/skills/cinema` |
| cursor | `~/.cursor/skills/cinema` |
| antigravity | `~/.gemini/config/skills/cinema` |

To build a zip instead: `npm run package` writes `dist/cinema.zip` (needs the system `zip` tool).

## Usage

1. Create a prompt and shot plan:

       /cinema kling "detective walks down an alley at night, raining"

2. Audit a prompt:

       /cinema audit "cinematic, epic, 8k, masterpiece, a car" --target kling

3. Audit a generated clip:

       /cinema audit clip.mp4 --prompt prompt.txt

An unknown target (for example `/cinema sora "..."`) falls back to `general` and says so.

## Targets

| Target | Models listed in `catalogue/tools.json` | verified_on |
|---|---|---|
| kling | kling-video-v4_0 (default in the Kling MCP), v4_0_flash, v3_0, v3_0_omni, v3_0_turbo, o1, v2_6, v2_5 | 2026-12-13 |
| flow | Omni 1.2 Flash (default video model since 2026-11-21), Veo 3.1 - Lite | 2026-12-13 |
| runway | Gen-4.5 (text and image to video), Gen-4 Turbo (image to video only) | 2026-12-13 |
| general | none; tool-agnostic fallback | 2026-12-13 |

## Credits warning

Generation spends credits on your Kling or Flow account. The skill never generates without your explicit yes for that specific generation, never retries a paid job on its own, and sets `max_credits` on every Flow call.

## Refreshing tool facts (maintainers)

1. Re-verify `catalogue/tools.json` and every entry's `tool_notes` against their sources.
2. Bump `verified_on` on each source you re-checked.
3. Run `npm run validate && npm run build && node evals/run-evals.mjs`.

The validator flags any source older than 365 days.

## Licence and author

MIT, Copyright (c) 2026 Amir Qayyum Khan. See `LICENSE`.
