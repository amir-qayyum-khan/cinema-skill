# Rubric

Used for the silent self-check before showing a prompt (create mode) and as the scoring sheet for prompt audit and clip audit. Score each check pass, weak or fail. Quote the prompt in the reason.

Tool facts (order, limits, negatives) come from `tool-<target>.md`.

## Prompt checks

1. **Concrete subject and action**
   - pass: names a specific subject and a visible action ("a detective in a wet trench coat walks away from camera").
   - weak: subject or action is vague ("a man", "something happens") but one of them is concrete.
   - fail: no subject, or only mood words ("a sad, beautiful scene").

2. **One shot size**
   - pass: exactly one framing (medium close-up).
   - weak: two sizes joined with "to" and no move that explains the change (wide to close-up).
   - fail: two or more conflicting sizes (extreme wide and extreme close-up).

3. **One camera move with speed & endpoint**
   - pass: one move (or a deliberately static frame), with explicit speed/pacing (`locked-off`, `slow/glacial`, `steady`, `brisk`, or `whip`) and a clear motion endpoint where action settles.
   - weak: two moves in a chain that one clip can hold (push-in then tilt up) in a short clip, or missing speed / unended looping motion.
   - fail: three or more moves, or a static camera plus a move.

4. **Lens stated when depth matters**
   - pass: focal length or lens type named when depth, compression or faces matter (85mm, shallow depth of field).
   - weak: depth matters but only "cinematic" or "bokeh" is given.
   - fail: depth is central (portrait, rack focus, deep landscape) and no lens or depth is stated. Pass by default when depth does not matter.

5. **Light source and direction**
   - pass: names the source and where it comes from (low sun from camera left, neon sign behind the subject).
   - weak: names a light type but no source or direction ("soft light").
   - fail: no light stated in a shot where light drives the look.

6. **Atmosphere intensity stated when present**
   - pass: weather or atmosphere has an intensity word or concrete visual from the catalogue ladder (steady rain, thin streaks).
   - weak: names it with no intensity ("rain", "fog").
   - fail: contradictory intensity ("light drizzle in a downpour"). Pass by default when no atmosphere is present.

7. **No light, weather or time conflict**
   - pass: nothing in the prompt appears in `conflicts.md` and the elements agree.
   - weak: a soft tension that works with wording (soft fill under hard key).
   - fail: a listed conflict, or one you can see (golden hour with downpour, moonlight at midday, fog with a sharp deep background).

8. **Style, colour and mood aligned**
   - pass: grade, palette and mood point the same way (cool blue night, tense mood, desaturated grade).
   - weak: one style word out of line with the rest.
   - fail: opposite directions (vivid saturated colour with a bleak, desaturated mood), or several competing look references.

9. **At most about 8 technical keywords**
   - pass: 8 or fewer camera, lens, light and grade terms.
   - weak: 9 to 12.
   - fail: more than 12, or a list of terms with no sentence structure. Also check the tool's max words in `tool-<target>.md`; over it is weak, double it is fail.

10. **No negations in the main prompt**
    - pass: wanted things only. Exclusions are in a negative-prompt field (and only when the tool has one).
    - weak: one "no X" or "without X" in the main prompt.
    - fail: several negations, or "no X" used where X is the main risk. Fix by describing what is there instead (say "empty street" not "no people").

11. **Aspect ratio set**
    - pass: ratio is given and is one the tool supports.
    - weak: given but not checked against the tool, or in a field that is not set.
    - fail: missing, or unsupported by the target (a ratio not in the Aspects list of tool-<target>.md).

12. **Target-tool order respected**
    - pass: parts appear in the order in `tool-<target>.md` (or Kling 4.0 Omni-Ref order `Asset roles -> Overall settings -> Timestamped sequence -> Audio` when references/Elements are attached). For Image-to-Video or saved Elements, prompt focuses on motion, camera, and light rather than re-describing static appearance from the reference.
    - weak: right parts, order slightly off, or I2V/Element prompt unnecessarily re-describes static traits locked in the image/Element.
    - fail: key parts missing or reversed (Kling: camera language before the subject; Flow: framing buried at the end). For `general`, one shot-first sentence passes.

13. **Known failure modes avoided**
    - pass: nothing in `failures.md` is triggered.
    - weak: a risk exists but is softened (small face in wide shot, unimportant).
    - fail: the prompt depends on a known weak spot: hero face in a wide shot, fine hand action, readable on-screen text, exact counts, complex physics.

14. **Multi-shot: style bible and continuity joins**
    - pass: character block, palette, lens and grade appear verbatim in every shot, and consecutive shots carry a continuity join (screen direction, light/wardrobe match, or cut trigger).
    - weak: bible repeated but reworded, or continuity joins between shots are missing.
    - fail: bible missing in one or more shots, no bible, or consecutive shots contradict screen direction or light without a story change. Mark not applicable for a single shot and leave it out of the score.
    - Character hold is optional: a saved Element (Kling), Ingredients (Flow), a start-frame photo (Runway) or the verbatim bible text all count. Do not mark a prompt down for lacking Elements.

15. **Audio and dialogue match target support**
    - pass: audio/dialogue cues match `tool-<target>.md` when sound is part of the scene on an audio-capable target (`flow` `Audio:` line or separate sentence; `kling` 3.0/4.0 quoted speech or ambient cues), or audio is omitted on silent-only targets (Runway Gen-4.5).
    - weak: sound or speech is clearly implied by the scene on an audio-capable target (`flow`, `kling` 3.0/4.0) but left out, or formatted loosely.
    - fail: audio/dialogue cues are written for a silent-only target (Runway Gen-4.5), or dialogue breaks target formatting. Mark not applicable when the target is `general` and no audio is requested, and leave it out of the score.

## Scoring (out of 10)

Pass counts 1, weak 0.5, fail 0. Sum the applicable checks, divide by the number of applicable checks, multiply by 10, round to one decimal. In create mode, anything below 8 must be fixed before showing. In audit mode, show the score and the rewrite.

Checks 1, 7 and 10 are heavy: a fail on any of them caps the overall score at 6, whatever the sum.

## Audit report layout

```
Target: <target>   Rules verified_on: <date>
1  pass   <reason>
2  weak   <reason>
...
Conflicts: <list or none>
Failure modes at risk: <list or none>
Score: <x>/10
Rewrite (<target>): <prompt>
```

## Clip checks

Compare extracted frames with the prompt or shot plan. Each: matched, partial or missed, with the frame number as evidence.

| Check | What to look for |
|---|---|
| Shot size | Subject fills the frame the way the plan says, in most frames. |
| Angle | Camera height and tilt match (low angle, eye level, top-down). |
| Camera move | Compare first and last frames: did the framing change in the planned direction and by roughly the planned amount? One move only. |
| Light direction and colour | Shadows and highlights fall on the planned side. Colour temperature matches (warm low sun, cool moon). |
| Weather intensity | Rain, fog, wind or dust at the planned level, not heavier or lighter, and present in every frame. |
| Face and prop drift | Same face, clothes, hair and held props from first to last frame. Note the first frame where it changes. |
| Warped text | Signs, labels and screens are readable or sensibly blurred; no garbled letters. |
| Unwanted cuts | A sudden jump in scene, angle or character between adjacent frames. |

Report: matched, missed, and next prompt change. Each miss gets one concrete edit that points at the cause (reword a phrase, drop a competing term, move the subject closer, use a technique id). Pull fixes from `failures.md` and the entry's `Mistakes:` line.
