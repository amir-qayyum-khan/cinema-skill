# Output files

Used by SKILL.md section 4 when no generation tool is used, or the user declines it.

## Folder

`cinema-out/<slug>/` in the current working directory.

`<slug>`: the idea in lowercase words joined by `-`, at most 5 words, letters and digits only (for example `detective-alley-night-rain`). If the folder exists, add `-2`, `-3`.

## Files

- `shot-plan.md`: the approved plan.
- `scene-NN-<target>.txt`: one per shot. `NN` is 01, 02, ... and `<target>` is kling, flow, runway or general.

## shot-plan.md

```
# <short title>

Target: <target>    Aspect: <ratio>    Shots: <N>    Total: <seconds> s

## Style bible   (only for multi-shot)
Character: ...
Palette: ...
Lens / grade / light key: ...

## Shot 1
Size / angle: ...
Lens: ...
Camera move / rig / speed: ...
Light: ...
Atmosphere: ...
Beats (with endpoint): ...
Audio: ... (if target supports audio; else omit)
Continuity join: ... (multi-shot only)

## Notes
Conflicts resolved: ...
Defaults used: ...
```

## scene-NN-<target>.txt

```
PROMPT
<the final prompt, one paragraph, in the target's order>

NEGATIVE PROMPT
<text, or: none (this tool has no negative prompt field)>

SETTINGS
aspect: <ratio>
duration: <seconds> s
model: <model from the tool or tool file; "choose in the app" if unknown>
technique: <Flow technique id, or none>
rules verified_on: <date from tool-<target>.md>
```

Rules:

- Multi-shot: repeat the style bible text verbatim inside every PROMPT.
- No negations in PROMPT. Put exclusions in NEGATIVE PROMPT only when the tool supports it.
- Plain text, no markdown inside the .txt files, so it can be pasted straight into a tool.
- After writing, list the paths and say how to use them (paste into the tool; for Runway paste into the web app).
- Never overwrite existing files. Use the next free slug.
