# Questions

How to ask. Used by SKILL.md section 2b.

## Format

- Rounds of 3 to 4 questions. At most 2 rounds per request. A bare idea gets one round.
- Every question: a short stem, numbered options (3 to 4), and a last option "you choose".
- Example:

```
1. How hard is the rain falling?
   1) Drizzle  2) Steady rain  3) Downpour  4) You choose
```

- Accept "1,3,2" (answers in question order), a single word, or free text. Anything you cannot read: treat as "you choose" and say what you picked.
- After round 2, stop asking. Fill what is left from defaults and list them in the shot plan so the user can change them.
- Do not repeat a question the user already answered in the idea.

## Always ask (unless given)

1. Aspect ratio: 1) 16:9  2) 9:16  3) 1:1  4) you choose. (Flow offers 16:9 and 9:16 only. Kling also offers 21:9 on some models. Check `tool-<target>.md` and drop options the tool lacks.)
2. Mood: 1) Tense  2) Warm or tender  3) Epic or awe  4) you choose. Swap in other moods from `emotions.md` when the idea hints at them (melancholy, joy, dread, wonder). Use the matching `emotions.md` entry to pick techniques.

Put these two in round 1. Add clip length as a third question when the tool has a duration range and the user gave none.

## Element cues to catalogue questions

Take the stem and options from the `Ask:` line of the entry. Rewrite the options as numbered choices and add "you choose".

| Cue in the idea | Entry to read | What to ask |
|---|---|---|
| rain, drizzle, downpour, storm | `atmosphere.md` Falling rain (atm-rain) | intensity; falling rain or wet aftermath (`atm-wet-surfaces`) |
| wet street, puddles | `atmosphere.md` wet surfaces | how wet |
| wind, breeze, gust | `atmosphere.md` Wind | strength |
| fog, mist, haze | `atmosphere.md` fog, mist, haze entries | density; ground fog or air haze |
| snow, blizzard | `atmosphere.md` snow | intensity, drifting or falling |
| dust, sand, smoke, steam | `atmosphere.md` dust, smoke entries | intensity and direction |
| heat, desert, mirage | `atmosphere.md` heat shimmer | strength |
| night, dark, indoors, interior | `lighting.md` sources (neon, lamp, moonlight, fire, practicals) | visible light source |
| dawn, sunset, golden hour, blue hour, noon | `time-of-day.md` | which exact moment; light direction |
| bright, airy, moody, shadowy | `lighting.md` key (high-key, low-key) | how bright |
| walks, runs, follows, chase | `movements.md` | camera: follow, track, static; one only |
| face, portrait, crowd | `failures.md` faces, `shot-sizes.md` | how close; faces in wide shots smear |
| two or more shots, sequence, scene | SKILL.md section 3 | shot count; one character look |
| named camera, lens or film stock | `gear-looks.md` | use as a look only; do not stack with other style words |

Use `ask` lines from the file when they exist. When an element has no `Ask:` line, write one yourself in the same shape.

## Priorities when you must cut

If more than 8 questions apply, keep in this order: aspect, mood, weather or atmosphere intensity, light source, time of day, camera move, shot count, clip length. Default the rest.

## Defaults for a bare idea

Mid shot, eye level, 35mm look, slow push-in, soft motivated light, neutral grade, 16:9, 5 s clip (or the tool's default duration). Show these in the shot plan.
