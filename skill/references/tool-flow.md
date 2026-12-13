<!-- GENERATED from catalogue/ - do not edit -->

# Target: flow

- Prompt order:
  - shot framing and camera motion
  - subject and character details
  - action
  - location and time
  - lighting
  - style
  - audio and dialogue (separate sentences or an Audio: line)
- Max words: 100
- Negative prompt: false
- Durations:
  - Omni 1.2 Flash: 3-15 s whole seconds with Plus, Pro or Ultra; 3-10 s on the free tier
  - Veo 3.1 - Lite: 4, 6 or 8 s for text, first frame and first-and-last frames; references 8 s only
- Aspects:
  - 16:9
  - 9:16
- Special controls:
  - Frames to Video (first and last frame)
  - Ingredients / References to Video (up to 3 references in the Flow tool)
  - Video to Video editing (Omni Flash only), up to 3 conversational edit turns
  - Omni Extend 3-10 s (subscribers, web); Veo 3.1 Lite cannot extend
  - Voices: preset voice, then type @Voice: name in the prompt (Omni Flash)
  - Resolution 360p (one third the credits of 720p) or 720p; upscale to 1080p (4K on Ultra)
  - flow_techniques ready-made camera phrases (dolly zoom, crash zoom, orbit 360, frozen time, speed ramp, FPV, pull-back reveal, static, handheld, lateral track, crane up, top-down); id passed as technique
  - max_credits cap per scene in flow_generate (default 25)
- Models:
  - Omni 1.2 Flash (Flow default video model since 2026-11-21)
  - Veo 3.1 - Lite

## Notes
- Credits per video at 720p (Flow tool): Omni 1.2 Flash 3 per second up to 10 s then 6 per second after; Veo 3.1 Lite 10 per clip; 360p a third. Always set max_credits and get user approval.
- Veo prompt guide (DeepMind) names seven parts: shot framing and motion, style, lighting, character, location, action, dialogue. It sets no fixed order: one tip says start by naming the kind of video, but its worked examples open with the camera framing. The skill puts framing first.
- Gemini Omni guide (DeepMind) lists five parts: shot framing and motion, style, lighting, location, action. It says Omni needs less prescriptive prompts than Veo: state the intent and leave detail to the model. Complex actions: name once, do not describe frame by frame. Edit one change at a time.
- Audio line: Veo guide says name the sounds, inline or in a separate section such as Audio: crunchy typing sounds, giggles. Vertex guide says use separate sentences for audio. Omni guide writes dialogue as a speaker tag then quoted line, music cues inline.
- Dialogue: Speaker: "line" format (Veo guide examples; Omni example uses replies: "line"). Flow blog: speech is less likely if the line does not fit an 8 second clip, or involves minors. That blog dates from the Veo 3 launch.
- Negatives: Vertex Veo guide supports a negative prompt for the API and says to list nouns (wall, frame) rather than write no walls. The Omni guide has no negative guidance, though its examples contain short exclusions such as no jump cuts. The Flow help page does not mention a negative field. Skill default: positive wording only.
- On-screen text: by default the Flow tool adds a subtitle and text blocker to video prompts because Omni may burn in garbled captions; set on_screen_text true when words are wanted.
- Aspect ratios: the Flow help page says both aspect ratios without naming them; the Flow tool states video supports 16:9 and 9:16 only.
- Vertex guide warns some advanced camera angles and lenses are not officially supported, so results vary.
- Gemini API Veo 3.1 preview models were shut down 2026-10-22 (aistudio.google.com/docs/video), with Gemini Omni Flash as the replacement; Flow itself still offers Veo 3.1 - Lite.
- max_words 100 is the skill recommendation: Omni needs shorter prompts; Veo examples run to about 100 words.

## Sources (facts verified on the date shown)
- Flow tool descriptions (flow_generate, flow_techniques) read 2026-12-13: default model Omni 1.2 Flash since 2026-11-21, credits and 16:9/9:16 aspect limits come from here, since the Flow help page lacks them: https://flow.google.com/ (verified_on 2026-12-13)
- Google Flow Help: Learn about Flow models and supported features: https://support.google.com/flow/answer/16352836 (verified_on 2026-12-13)
- Google DeepMind: How to create effective prompts with Veo: https://deepmind.google/models/veo/prompt-guide/ (verified_on 2026-12-13)
- Google DeepMind: How to create effective prompts with Gemini Omni: https://deepmind.google/models/gemini-omni/prompt-guide/ (verified_on 2026-12-13)
- Google Cloud: Veo video generation prompt guide: https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide (verified_on 2026-12-13)
- Google blog: 5 tips for using Flow: https://blog.google/innovation-and-ai/products/flow-video-tips/ (verified_on 2026-12-13)
- Gemini API video docs (Veo preview shutdown notice): https://aistudio.google.com/docs/video (verified_on 2026-12-13)

## Catalogue entries with flow-specific notes
- Overhead / top-down (overhead-top-down): Technique id "top-down": strict top-down overhead, camera pointing straight down, perpendicular to the surface (from flow_techniques).
- Pull-back reveal (pull-back-reveal): Technique id "pull-back-reveal" from flow_techniques; pass it as the scene technique in flow_generate.
- Lateral tracking shot (lateral-tracking): Technique id "lateral-track" from flow_techniques; pass it as the scene technique in flow_generate.
- Crane shot (crane-shot): Technique id "crane-up" from flow_techniques; pass it as the scene technique in flow_generate.
- Orbit 360 (orbit-360): Technique id "orbit-360" from flow_techniques; pass it as the scene technique in flow_generate.
- Handheld (handheld): Technique id "handheld" from flow_techniques; pass it as the scene technique in flow_generate.
- FPV drone flight (fpv-drone): Technique id "fpv-flythrough" from flow_techniques; pass it as the scene technique in flow_generate.
- Dolly zoom (dolly-zoom): Technique id "dolly-zoom" from flow_techniques; pass it as the scene technique in flow_generate.
- Locked-off static (locked-off-static): Technique id "static" from flow_techniques; pass it as the scene technique in flow_generate.
- Crash zoom (crash-zoom): Technique id "crash-zoom" from flow_techniques; pass it as the scene technique in flow_generate. Related id "snap-zoom-eyes": sudden snap zoom from a medium shot into an extreme close-up of the eyes, ending sharp.
- Bullet time (bullet-time): Technique id "frozen-time" from flow_techniques; pass it as the scene technique in flow_generate.
- Speed ramp (speed-ramp): Technique id "speed-ramp" from flow_techniques; pass it as the scene technique in flow_generate.
