<!-- GENERATED from catalogue/ - do not edit -->

# Target: kling

- Prompt order:
  - subject (with description)
  - subject movement
  - scene
  - camera language
  - lighting
  - atmosphere
  - audio and dialogue (3.0 and 4.0)
- Max words: 120
- Negative prompt: true
- Durations:
  - kling-video-v4_0: 3-30 s, whole seconds, default 10
  - kling-video-v4_0_flash: 3-20 s, 720p only
  - kling-video-v3_0 / v3_0_omni / v3_0_turbo: 3-15 s
  - kling-video-v2_6 / v2_5 / o1: 5 or 10 s
- Aspects:
  - 16:9
  - 9:16
  - 1:1
  - 21:9 (4.0 and 4.0 Flash only)
  - Auto (Kling 4.0 guide)
- Special controls:
  - camera_control (API): type simple with config axes horizontal, vertical, pan, tilt, roll, zoom each -10 to 10 with one axis non-zero, or presets down_back, forward_up, right_turn_forward, left_turn_forward. Not exposed by the Kling MCP text_to_video tool.
  - prefer_multi_shots (smart multi-shot splitting): default true on kling-video-v3_0, false on v3_0_omni; Kling 4.0 guide says multi-shot is on by default
  - enable_audio (native audio on 2.5, 2.6, 3.0, 3.0 omni); audio_prompt and music_prompt on 2.5
  - hdr none or hdr (4.0, 1080p and 4k only; from the Kling MCP spec, not mentioned in the 4.0 guide, which marks only video extension to 2 minutes as coming soon)
  - resolution 720p, 1080p, 4k (model dependent)
  - omni reference: @Image1 / @Video1 asset roles, up to 15 references on 4.0 (omni_ref_video tool)
  - keyframes (first, middle, last frame) on 4.0
  - motion control from a reference video or motion library
- Models:
  - kling-video-v4_0 (default in the Kling MCP)
  - kling-video-v4_0_flash
  - kling-video-v3_0
  - kling-video-v3_0_omni
  - kling-video-v3_0_turbo
  - kling-video-o1
  - kling-video-v2_6
  - kling-video-v2_5

## Notes
- Official text-to-video formula (kling.ai quickstart): Subject (with description) + Subject Movement + Scene (with description) + optional (Camera Language + Lighting + Atmosphere). Movement should be simple and fit a 5 s clip.
- Kling defines camera language as lens choices, shot types and edits (ultra-wide, bokeh, close-up, low angle, aerial, depth of field) and says to separate it from camera motion control.
- Kling 4.0 guide (omni/reference style) uses a different order: [Asset roles], [Overall settings: scene and texture, visual style, camera tone], [Sequence of events with timestamps like 0-3 s], [Audio: dialogue, ambient, music, SFX]. Use this when references are attached.
- DISAGREEMENT on negatives: the Kling 4.0 user guide says to describe wanted things, minimise negative instructions and warns negatives can increase errors, but its own examples put exclusions inside the prompt (no subtitles, no cuts) and suggests only no subtitles and no background music as needed. The Kling drift blog says negative terms like blur, distort, extra limbs act as guardrails. The API has a negative_prompt field, up to 2500 characters (secondary source: Civitai docs, 2500 from Atlas Cloud summary of the API). The Kling MCP text_to_video exposes no negative_prompt argument. Skill default: write positively, and use the field for nouns only when the API offers it.
- DISAGREEMENT on zoom sign: Civitai says negative zoom narrows the field of view and positive widens it; one third-party skill says the reverse. Test with a small value first. Kling camera blog gives no numeric ranges and says to use one main move per shot.
- Prompt limits: 8,000 tokens on Kling 4.0 (official guide); 2500 characters on older API prompt fields (secondary). max_words 120 is the skill recommendation, not a hard limit: Kling says longer is not better, start with one sentence on element, scene, action and emotion.
- Audio and dialogue: write speech in quotes in the target language; for a voice give age, tone, speed and emotion (Kling 4.0 guide). Third-party Kling 3.0 guides use Name (tone): line, which was not confirmed on an official page.
- Kling is not sensitive to numbers, so exact counts are unreliable; complex physics (ball bounces, throws) stay difficult.
- Multi-shot prompts: label each shot with its time range (SHOT 1, 0.0-4.0 s); for one take say one continuous master shot with no visible cuts.
- Official docs on app.klingai.com and kling.ai/document-api returned only a page title to the fetch tool (JavaScript rendered), so API parameter facts came from the Kling MCP who_am_i spec, Civitai developer docs and a search summary, and are marked secondary.

## Sources (facts verified on the date shown)
- Kling: How to write effective text-to-video prompts (official formula): https://kling.ai/quickstart/text-to-video-prompt-guide (verified_on 2026-12-13)
- Kling 4.0 model user guide (formula, negatives, durations, audio, limits): https://kling.ai/quickstart/kling-4-model-user-guide (verified_on 2026-12-13)
- Kling AI camera control guide: https://kling.ai/blog/kling-ai-camera-control-video-guide (verified_on 2026-12-13)
- Kling AI blog: fix AI video drift: https://kling.ai/blog/fix-ai-video-drift-consistency-guide (verified_on 2026-12-13)
- Kling MCP who_am_i text_to_video model list, read 2026-12-13 (models, durations, aspect ratios, audio args): https://kling.ai/ (verified_on 2026-12-13)
- Civitai developer docs: Kling recipe (camera_control axes, negative prompt, durations) - secondary: http://developer.civitai.com/orchestration/recipes/kling (verified_on 2026-12-13)

## Catalogue entries with kling-specific notes
- Truck (lateral move) (truck): Kling cameraControl config field "horizontal" (range -10 to 10, others left null) moves the camera sideways, negative left and positive right. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Pan (pan): Kling cameraControl config field "pan" (range -10 to 10, others left null) rotates around the Y axis, negative turns left and positive turns right. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Tilt (tilt): Kling cameraControl config field "tilt" (range -10 to 10, others left null) rotates around the X axis, negative tilts down and positive tilts up. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Pedestal (pedestal): Kling cameraControl config field "vertical" (range -10 to 10, others left null) moves the camera vertically, negative down and positive up. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Zoom (zoom): Kling cameraControl config field "zoom" (range -10 to 10, others left null) changes field of view; one source says negative narrows and positive widens it, others invert it. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Dutch roll (dutch-roll): Kling cameraControl config field "roll" (range -10 to 10, others left null) rotates around the Z axis, negative counter-clockwise and positive clockwise. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
