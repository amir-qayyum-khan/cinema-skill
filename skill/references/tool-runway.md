<!-- GENERATED from catalogue/ - do not edit -->

# Target: runway

- Prompt order:
  - camera shot and movement
  - subject
  - action (one clear verb)
  - environment
  - lighting and look
  - supporting detail
- Max words: 60
- Negative prompt: false
- Durations:
  - Gen-4.5: 2-10 s (Runway help center, from a search excerpt; page returned 403)
  - kling_4 via Runway API: 3-30 s
  - kling_4_flash: 3-20 s
  - seedance2_5: 4-30 s or auto
- Aspects:
- Special controls:
  - Camera and subject motion are both written in the prompt: Image to Video template The camera [motion] as the subject [action]
  - Timestamp prompting, for example [00:01] X occurs, then Y
  - Animate Frames (same image as first and last input for a still shot)
  - Multi-Shot app for stitching separate beats
  - Text to Video (Gen-4.5) and Image to Video; Gen-4 Turbo is image to video only
- Models:
  - Gen-4.5 (gen4.5): current Runway text to video and image to video model
  - Gen-4 Turbo (gen4_turbo): image to video only
  - Also hosted in the Runway API: Kling 4.0 and 3.0, Seedance 2.5, Gemini Omni Flash 1.2, Veo 3.1, Aleph 2.0 (video editing), Act-Two

## Notes
- Runway Text to Video template: [Camera] shot of [subject] [action] in [environment]. [Supporting details]. The Runway guide says order matters far less than clarity, and no ideal length exists. Video descriptions need both visual and motion parts.
- Image to Video: focus almost only on motion, because the image fixes the look. Template: The camera [motion] as the subject [action]. Describe action with concrete verbs (pushes in, whip pan, emerges, crash zoom); refer to subjects with general words (the subject, she).
- The action-verb-first rule was not found as an explicit official rule. Official guidance says camera first then subject action in the templates; the verb-led advice comes from the same guide examples and third-party guides. Skill default: camera and subject move in one sentence linked by a verb (the camera trucks left, matching the runner), then one clear action verb.
- Camera and subject motion: Runway article says name how the two motions relate with a connecting verb; stacking verbs (orbit and crane and push in) is unreliable; give speed (models have no default speed); static shots are the hardest, so state that the camera is motionless and only the subject moves.
- Negatives: Runway says describe what to see, not what to avoid, and never mentions a negative prompt field. Positive phrasing even for stillness (the locked-off camera remains perfectly still).
- Camera control: no separate Runway camera control feature for Gen-4.5 was confirmed in any opened page; the Runway article says prompt text carries camera style and some tools offer settings. Treat camera as prompt text.
- Audio: Gen-4.5 does not generate embedded audio (Runway article); audio comes from separate tools or from hosted models such as Kling 3.0 and Seedance 2.5.
- Gen-4.5 camera terms (help center via search): pan, dolly/push in/pull back, truck, tracking, orbit/arc, crane up and down. Use dutch angle sparingly.
- Credits 12 per second and 24 or 25 fps for Gen-4.5 come from a search excerpt of the help center; those pages (help.runwayml.com) and docs.dev.runwayml.com guides returned 403 or 404 to the fetch tool.
- Aspect ratios for Gen-4.5 were not verified (docs.dev example shows 1280:720 for other models). aspects left empty on purpose.
- Over-long prompts: Runway warns over-specification can produce unexpected or unnatural results; start simple and add one detail at a time. max_words 60 is the skill recommendation.

## Sources (facts verified on the date shown)
- Runway Academy: Gen-4.5 prompting guide (opened): https://academy.runwayml.com/guides/prompting-guide (verified_on 2026-12-13)
- Runway: AI camera prompts (opened): https://runway.com/articles/ai-camera-prompts (verified_on 2026-12-13)
- Runway: Can AI generate videos with sound (opened): https://runway.com/articles/can-ai-generate-videos-with-sound (verified_on 2026-12-13)
- Runway API docs: video models (opened): https://docs.dev.runwayml.com/guides/models/ (verified_on 2026-12-13)
- Runway help: Text to Video prompting guide (403 on fetch; search excerpt only): https://help.runwayml.com/hc/en-us/articles/42460036199443-Text-to-Video-Prompting-Guide (verified_on 2026-12-13)
- Runway help: Creating with Gen-4.5 (403 on fetch; search excerpt only): https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5 (verified_on 2026-12-13)
