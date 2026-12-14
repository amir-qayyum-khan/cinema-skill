<!-- GENERATED from catalogue/ - do not edit -->

# failures (17 entries)

## Faces smear in wide shots (fail-faces-smear-wide)
- Definition: Faces take few pixels in a wide shot, so the model has little detail to hold and faces blur or change between frames.
- Effect: Characters lose identity and look melted at distance.
- Use when: Fix: move closer (medium or close-up) when a face matters, or keep the wide shot but make the face small and unimportant. Anchor identity with a reference image framed the same way.
- Phrasing: medium close-up of the character, face sharp and clearly lit
- Mistakes: Asking for a hero face inside an extreme wide shot. | Matching a portrait reference to a full-body shot.
- Example: Medium close-up of a sailor on a deck, face sharp and clearly lit, sea behind softly blurred, overcast light.
- Sources: [kling.ai](https://kling.ai/blog/fix-ai-video-drift-consistency-guide), [academy.runwayml.com](https://academy.runwayml.com/guides/prompting-guide)

## Fine hand actions glitch (fail-fine-hands)
- Definition: Detailed finger work such as typing, knitting or playing piano pushes the model past reliable limits.
- Effect: Extra, fused or melting fingers.
- Use when: Fix: pick one simple hand action, frame it large or hide the fingers, use a single clear verb, and keep the action short.
- Phrasing: hands rest around a mug, one slow lift of the cup
- Mistakes: Describing five finger movements in a single clip. | Asking for a close-up of piano playing.
- Example: Close-up of hands resting around a ceramic mug, one slow lift of the cup, steam rising, soft window light.
- Sources: [academy.runwayml.com](https://academy.runwayml.com/guides/prompting-guide), [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide), [kling.ai](https://kling.ai/quickstart/text-to-video-prompt-guide)

## On-screen text warps (fail-onscreen-text)
- Definition: Models draw letters as shapes, so words wobble, change spelling or get replaced by garbled captions.
- Effect: Signs, titles and labels read as nonsense.
- Use when: Fix: ask for little or no text; if text is needed, quote the exact short words, say where it sits and keep it still, or add text in editing afterwards. Flow adds a subtitle blocker by default unless text is requested.
- Phrasing: a plain shop sign with the single word OPEN in clean capital letters, held steady
- Mistakes: Long sentences of text in frame. | Expecting captions to match the spoken line.
- Example: Medium shot of a cafe door with a plain sign reading OPEN in clean capital letters held steady, warm interior light, rainy street behind.
- Sources: [flow.google.com](https://flow.google.com/), [deepmind.google](https://deepmind.google/models/gemini-omni/prompt-guide/), [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide)

## Rack focus is unreliable (fail-rack-focus-unreliable)
- Definition: Focus shifts between two subjects are a lens effect the models only approximate.
- Effect: Focus pops, goes soft on both subjects, or never shifts.
- Use when: Fix: describe one clear pair (foreground object, then face), keep both within one shot size, or cut as two clips with different focus. Use a first and last frame when the tool offers it.
- Phrasing: focus starts on the glass in the foreground then shifts smoothly to the face behind it
- Mistakes: Asking for three focus targets. | Combining a rack focus with a fast camera move.
- Example: Medium shot where focus starts on the glass in the foreground, then shifts smoothly to the face behind it, shallow depth of field, warm bar light.
- Sources: [docs.cloud.google.com](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide), [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide)

## Dutch angle and fisheye get corrected mid-clip (fail-dutch-fisheye-corrected)
- Definition: Strong tilts and extreme distortion drift back to a normal horizon or normal lens as the clip runs.
- Effect: The look fades in the second half of the clip.
- Use when: Fix: state the tilt or lens once, early and plainly, keep the clip short, use a tilt of moderate size, and use a first-frame image with the look already applied. Generate longer scenes as separate clips.
- Phrasing: a clearly tilted frame with the horizon at a steep slant held for the full clip
- Mistakes: Requesting a dutch angle together with a camera orbit. | Using fisheye and dutch roll in the same clip.
- Example: Medium shot of a man in a bar with a clearly tilted frame, horizon at a steep slant held for the whole clip, neon spill, shallow depth of field.
- Sources: [docs.cloud.google.com](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide), [runway.com](https://runway.com/articles/ai-camera-prompts)

## Water on lens reads as rain (fail-lens-water-as-rain)
- Definition: Droplets on a lens are an optical artifact, but the model usually reads them as weather.
- Effect: Rain appears in the scene instead of drops on glass.
- Use when: Fix: describe the lens or window as the glass between camera and scene, say the scene itself is dry, and keep the drops small and still. If the look matters, add it in post.
- Phrasing: dry scene seen through a rain-spotted window pane with a few still drops on the glass
- Mistakes: Writing water on the lens and also heavy rain. | Leaving out the glass the drops sit on.
- Example: Medium shot of a dry city street seen through a window pane with a few still drops on the glass, soft focus beyond the drops, grey daylight.
- Sources: [academy.runwayml.com](https://academy.runwayml.com/guides/prompting-guide), [deepmind.google](https://deepmind.google/models/veo/prompt-guide/)

## Unusual creatures need part-by-part description (fail-unusual-creatures)
- Definition: The model blends familiar animals when a creature has no clear reference.
- Effect: The creature merges into a dog, bird or person.
- Use when: Fix: list parts in order (body, limbs, head, skin, size) with plain nouns and a comparison to known animals, and add a reference image if possible.
- Phrasing: a creature with a long grey body, six thin legs, a flat wide head and smooth wet skin, the size of a horse
- Mistakes: Naming a made-up species and nothing else. | Mixing four animals in one phrase.
- Example: Wide shot of a creature with a long grey body, six thin legs, a flat wide head and smooth wet skin, the size of a horse, walking through a misty marsh.
- Sources: [deepmind.google](https://deepmind.google/models/veo/prompt-guide/), [kling.ai](https://kling.ai/quickstart/text-to-video-prompt-guide)

## Overacting emotions (fail-overacting)
- Definition: Strong emotion words push faces into extreme expressions.
- Effect: Cartoonish crying, screaming or grinning.
- Use when: Fix: describe a small physical action (a swallow, a slow breath, eyes lowering) and a quiet emotion level.
- Phrasing: a subtle shift of the eyes, a slow breath, a faint smile
- Mistakes: Writing devastated, hysterical, ecstatic. | Stacking three emotions in one line.
- Example: Close-up of a woman reading a letter, a subtle shift of the eyes, a slow breath, a faint smile, soft window light.
- Sources: [academy.runwayml.com](https://academy.runwayml.com/guides/prompting-guide), [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide)

## Style drift over a clip (fail-style-drift)
- Definition: Across frames the model re-decides the look, so palette, lens feel or texture change.
- Effect: Start and end look like different films.
- Use when: Fix: state the style once at the start with concrete terms (grade, lens, light), keep clips short, repeat the same style words in every clip of a sequence, and use reference frames.
- Phrasing: one consistent warm film look, the same soft light and muted palette throughout
- Mistakes: Writing vague style words like cinematic. | Changing the style words between clips.
- Example: Medium shot of a woman walking through a market, one consistent warm film look, the same soft light and muted palette throughout, 35mm lens feel.
- Sources: [kling.ai](https://kling.ai/blog/fix-ai-video-drift-consistency-guide), [blog.google](https://blog.google/innovation-and-ai/products/flow-video-tips/)

## Props morph (fail-props-morph)
- Definition: Held objects change shape, size or number as the clip runs.
- Effect: A cup becomes a bottle, a sword grows.
- Use when: Fix: use one prop, name it plainly, keep it in a simple action, shorten the clip, and use a reference image of the prop.
- Phrasing: one red ceramic mug held steadily in the right hand
- Mistakes: Several props moving at the same time. | Passing an object between hands in one clip.
- Example: Medium shot of a barista holding one red ceramic mug steadily in the right hand, warm cafe light, shallow depth of field.
- Sources: [kling.ai](https://kling.ai/blog/fix-ai-video-drift-consistency-guide), [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide)

## Too many keywords get truncated or diluted (fail-keyword-overload)
- Definition: Long keyword lists fight each other, and tools can ignore the tail or follow no part clearly.
- Effect: Details are dropped or the result looks generic.
- Use when: Fix: lead with the shot phrase and write one clear sentence with about 8 technical terms; start short and add only details that change the picture.
- Phrasing: one clear sentence with the shot first and a few key terms
- Mistakes: Piling on adjectives. | Pasting a 60-term quality tag list.
- Example: Low angle medium shot of a mechanic wiping her hands in a garage, warm tungsten practical light, shallow depth of field, slow push-in.
- Sources: [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide), [academy.runwayml.com](https://academy.runwayml.com/guides/prompting-guide), [kling.ai](https://kling.ai/quickstart/text-to-video-prompt-guide)

## Conflicting camera instructions (fail-conflicting-camera)
- Definition: Two moves that cannot coexist, such as static plus push-in, or orbit plus crane plus push-in.
- Effect: The camera judders, drifts or ignores both.
- Use when: Fix: use one main camera move per clip, tie it to the subject with a connecting verb, name a speed, and make a second move its own clip.
- Phrasing: the camera slowly pushes in as the subject turns toward the window
- Mistakes: Writing static camera and fast push-in together. | Listing three moves in one sentence.
- Example: The camera slowly pushes in as a woman turns toward the window, soft morning light, shallow depth of field.
- Sources: [kling.ai](https://kling.ai/blog/kling-ai-camera-control-video-guide), [runway.com](https://runway.com/articles/ai-camera-prompts)

## Negation backfires (fail-negation-backfires)
- Definition: Naming an unwanted thing, even with no or without, can put it in the picture.
- Effect: The forbidden object or style shows up.
- Use when: Fix: write what should be there (an empty street, a plain wall); where a negative field exists, list the unwanted nouns there instead.
- Phrasing: an empty street at dawn, a plain wall behind the subject
- Mistakes: Writing no people, no cars, no text. | Telling the model what to avoid in the main prompt.
- Example: Wide shot of an empty street at dawn, a plain wall behind a lone cyclist, soft grey light.
- Sources: [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide), [academy.runwayml.com](https://academy.runwayml.com/guides/prompting-guide), [docs.cloud.google.com](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide)

## Static shots still drift (fail-static-camera-drifts)
- Definition: Asking only for a still shot does not always produce a locked frame.
- Effect: Small camera sway appears.
- Use when: Fix: say the camera is on a tripod and fixed, state that only the subject moves, and add a stabilise step in editing.
- Phrasing: locked-off camera on a tripod, only the subject moves
- Mistakes: Writing only static. | Adding a move word like slowly.
- Example: Locked-off camera on a tripod, only the subject moves, a man pouring tea at a wooden table, soft side light.
- Sources: [academy.runwayml.com](https://academy.runwayml.com/guides/prompting-guide), [runway.com](https://runway.com/articles/ai-camera-prompts)

## Unwanted cuts inside one shot (fail-unwanted-cuts)
- Definition: The model adds cuts, especially in longer clips or when multi-shot is on.
- Effect: A single shot turns into several angles.
- Use when: Fix: say it is one continuous shot with no visible cuts, or switch multi-shot off in the tool. Kling 4.0 has multi-shot on by default, and the Kling 3.0 default differs by model (on for kling-video-v3_0, off for v3_0_omni).
- Phrasing: one continuous master shot from start to finish, a single framing
- Mistakes: Leaving multi-shot on for a one-take plan. | Describing several locations in one prompt.
- Example: One continuous master shot of a chef plating a dish, a single framing from start to finish, warm kitchen light.
- Sources: [academy.runwayml.com](https://academy.runwayml.com/guides/prompting-guide), [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide)

## Exact counts are unreliable (fail-counting-objects)
- Definition: Models do not track exact numbers of items or people.
- Effect: Ten puppies become seven or thirteen.
- Use when: Fix: use a few (up to three) countable items or use words like a crowd or a small group.
- Phrasing: a small group of puppies playing on the sand
- Mistakes: Asking for exactly ten of anything. | Writing a count and expecting a match.
- Example: Wide shot of a small group of puppies playing on the sand at the edge of the sea, bright afternoon light.
- Sources: [kling.ai](https://kling.ai/quickstart/text-to-video-prompt-guide)

## Dialogue that does not fit the clip (fail-speech-outruns-clip)
- Definition: Long lines do not fit short clips, so speech is skipped or cut.
- Effect: Speech is missing or garbled.
- Use when: Fix: write short quoted lines that fit the clip length (a rule of thumb is about 2 spoken words per second) and tag the speaker.
- Phrasing: one short quoted line spoken by a tagged speaker
- Mistakes: Writing a paragraph of dialogue for an eight-second clip. | Leaving out who is speaking.
- Example: Close-up of a pilot, calm voice, says: "We are clear for landing." Cockpit hum in the background.
- Sources: [blog.google](https://blog.google/innovation-and-ai/products/flow-video-tips/), [kling.ai](https://kling.ai/quickstart/kling-4-model-user-guide)
