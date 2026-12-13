<!-- GENERATED from catalogue/ - do not edit -->

# movements (31 entries)

## Dolly in (dolly-in)
- Definition: The whole camera physically travels forward toward the subject on a dolly or similar rig.
- Effect: Builds attention and intimacy; perspective shifts as the camera gets closer.
- Use when: A realisation, decision or emotional beat that deserves emphasis.
- Phrasing: slow dolly in toward the subject
- Mistakes: Calling it a zoom; a dolly changes parallax, a zoom does not. | No speed given; say slow, steady or gradual.
- Example: Slow dolly in on a woman reading a letter at a kitchen table, medium shot becoming close-up, warm window light.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [en.wikipedia.org](https://en.wikipedia.org/wiki/Camera_dolly)

## Dolly out (dolly-out)
- Definition: The camera physically travels backward away from the subject.
- Effect: Creates distance, shows context or leaves a character alone.
- Use when: Scene endings, isolation, revealing what surrounds the subject.
- Phrasing: slow dolly out, camera drawing back from the subject
- Mistakes: Using it to simulate a zoom out; the foreground parallax is different.
- Example: Slow dolly out from a man sitting alone on a bench, the empty plaza widening around him, overcast light.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [en.wikipedia.org](https://en.wikipedia.org/wiki/Camera_dolly)

## Push-in (push-in)
- Definition: A gradual forward move toward the subject, tied to emotion or story emphasis.
- Effect: Draws the viewer into the subject's thought or decision.
- Use when: Timing the tightest framing to a key line or look.
- Phrasing: gentle push-in toward her face
- Mistakes: Pushing in so fast it feels like a crash zoom. | Pushing in on a scene with no emotional pay-off.
- Example: Gentle push-in on a chess player as he realises his mistake, medium close-up tightening, shallow depth of field.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/)

## Pull-out (pull-out)
- Definition: A backward move away from the subject, usually ending wider.
- Effect: Provides context, sense of loss or an ending beat.
- Use when: Closing a scene, revealing the context after a close detail.
- Phrasing: steady pull-out revealing the room around her
- Mistakes: Forgetting to say what is revealed at the end.
- Example: Steady pull-out from a close-up of a wedding ring to a wide shot of an empty church, soft diffused light.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/)

## Pull-back reveal (pull-back-reveal)
- Definition: A continuous move backward from a close detail to a wide view that shows the true scale or context.
- Effect: Surprise and perspective; the viewer re-reads what they just saw.
- Use when: Reveals of scale, aftermath, or a hidden situation.
- Phrasing: camera pulls straight back from a close-up to a very wide shot, revealing the surroundings
- flow: Technique id "pull-back-reveal" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Revealing something the model has not been told to place in the wide.
- Example: The camera pulls straight back from a close-up of a boy's hand holding a toy to a very wide shot of a ruined city street, hazy dust light.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [en.wikipedia.org](https://en.wikipedia.org/wiki/Crane_shot), [flow.google.com](https://flow.google.com/)

## Truck (lateral move) (truck)
- Definition: The camera moves sideways, parallel to the subject, without turning.
- Effect: Smooth side-on travel; parallax between foreground and background.
- Use when: Walking alongside a character, moving along a row of people or shopfronts.
- Phrasing: camera trucks left, sliding sideways parallel to the subject
- kling: Kling cameraControl config field "horizontal" (range -10 to 10, others left null) moves the camera sideways, negative left and positive right. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Mistakes: Confusing it with a pan; a truck moves the camera, a pan only turns it.
- Example: Camera trucks right along a line of commuters waiting at a platform, shallow focus, cool morning light.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [en.wikipedia.org](https://en.wikipedia.org/wiki/Tracking_shot), [developer.civitai.com](http://developer.civitai.com/orchestration/recipes/kling)

## Lateral tracking shot (lateral-tracking)
- Definition: A tracking shot where the camera moves sideways at the same pace as a moving subject.
- Effect: Keeps the subject in frame while the world slides by, adding energy and depth.
- Use when: Walk-and-talk, chases seen from the side, tour of a location.
- Phrasing: camera tracks sideways alongside the subject, parallel to their path
- flow: Technique id "lateral-track" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Not matching speed; the subject drifts out of frame.
- Example: The camera tracks sideways alongside a runner on a coastal road, foreground railings sliding past for parallax, golden hour.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Tracking_shot), [creativehut.org](https://creativehut.org/library/camera-movement/), [flow.google.com](https://flow.google.com/)

## Tracking shot (tracking-shot)
- Definition: Any shot where the camera travels with its subject, behind, ahead or beside it.
- Effect: Immersion; keeps the viewer beside the action.
- Use when: Following characters through spaces and delivering plot while moving.
- Phrasing: tracking shot following the character from behind
- Mistakes: Not saying direction: follow, lead or alongside.
- Example: Tracking shot following a waiter from behind as he weaves through a busy restaurant kitchen, steady movement, warm tungsten light.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Tracking_shot), [creativehut.org](https://creativehut.org/library/camera-movement/)

## Pan (pan)
- Definition: The camera turns horizontally on a fixed spot, like turning your head.
- Effect: Follows action, links two subjects or reveals a space.
- Use when: Following a mover, connecting two points, a slow reveal of a space.
- Phrasing: slow pan right following the figure
- kling: Kling cameraControl config field "pan" (range -10 to 10, others left null) rotates around the Y axis, negative turns left and positive turns right. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Mistakes: Calling a sideways translation a pan; that is a truck. | Panning fast on a wide scene, which causes judder.
- Example: Slow pan left across a harbor at dawn, fishing boats gliding into view, soft pink light, tripod-steady.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [developer.civitai.com](http://developer.civitai.com/orchestration/recipes/kling)

## Tilt (tilt)
- Definition: The camera pivots vertically from a fixed point.
- Effect: Reveals height or leads the eye down to a subject; a tilt up can make a figure look large.
- Use when: Introducing a character from feet to face, revealing a tall structure.
- Phrasing: slow tilt up from the boots to her face
- kling: Kling cameraControl config field "tilt" (range -10 to 10, others left null) rotates around the X axis, negative tilts down and positive tilts up. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Mistakes: Confusing it with a pedestal move; a tilt only points the lens.
- Example: Slow tilt up the steel frame of a skyscraper to a crane against the sunset, hard rim light, static base.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [developer.civitai.com](http://developer.civitai.com/orchestration/recipes/kling)

## Pedestal (pedestal)
- Definition: The whole camera rises or lowers straight up or down while staying level.
- Effect: Follows vertical action while keeping the angle constant; can show status.
- Use when: A character sitting or standing, rising up a stairwell, a gradual reveal.
- Phrasing: pedestal up, the camera rising straight up while staying level
- kling: Kling cameraControl config field "vertical" (range -10 to 10, others left null) moves the camera vertically, negative down and positive up. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Mistakes: Confusing it with a tilt or crane; the angle stays fixed and the position changes.
- Example: Pedestal down as a boy crouches to meet a dog, camera lowering straight to eye height, level horizon, soft afternoon light.
- Sources: [studiobinder.com](https://www.studiobinder.com/camera-shots/camera-movements/pedestal-shot/), [creativehut.org](https://creativehut.org/library/camera-movement/), [developer.civitai.com](http://developer.civitai.com/orchestration/recipes/kling)

## Crane shot (crane-shot)
- Definition: The camera rises or descends on a crane or jib arm, usually counterweighted for smooth motion.
- Effect: Opens or closes a scene; reveals location or leaves a character small.
- Use when: Opening or ending scenes, emotional isolation, grand reveals.
- Phrasing: crane up from eye level to a high angle
- flow: Technique id "crane-up" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Mixing it with a drone shot; the sweep path of a crane is arcing, a drone path is free-form.
- Example: The camera cranes smoothly upward from a mourner at a graveside to a high angle that shows rows of headstones, overcast soft light.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Crane_shot), [creativehut.org](https://creativehut.org/library/camera-movement/), [flow.google.com](https://flow.google.com/)

## Orbit / arc (orbit-arc)
- Definition: The camera circles the subject, partly (arc) or fully (orbit).
- Effect: Adds drama and a three-dimensional view of the subject; slow feels romantic, fast feels frantic.
- Use when: Hero reveals, intense emotional beats, product shots.
- Phrasing: camera arcs slowly 90 degrees around the subject
- Mistakes: Not giving a degree of rotation, which leaves the model guessing between a tilt and a full circle. | Letting the background change style as the camera moves.
- Example: The camera arcs slowly 90 degrees around a violinist on a rooftop at sunset, constant distance, warm backlight, shallow depth of field.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [en.wikipedia.org](https://en.wikipedia.org/wiki/Tracking_shot)

## Orbit 360 (orbit-360)
- Definition: The camera completes a full circle around a subject at constant height and distance.
- Effect: Spectacle and emphasis; used for hero moments and for frozen-time looks.
- Use when: Transformation moments, product turntables, showpiece beats.
- Phrasing: the camera orbits a full 360 degrees around the subject at constant height
- flow: Technique id "orbit-360" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Expecting the model to keep the back of the subject consistent; the unseen side gets invented.
- Example: The camera orbits a full 360 degrees around a dancer holding a pose in an empty hall, constant height, dust in the light shafts.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [en.wikipedia.org](https://en.wikipedia.org/wiki/Bullet_time), [flow.google.com](https://flow.google.com/)

## Handheld (handheld)
- Definition: The operator holds the camera, so natural body movement shakes the frame.
- Effect: Urgency, rawness and documentary realism.
- Use when: Chases, tense dialogue, observational scenes.
- Phrasing: handheld camera with subtle natural shake
- flow: Technique id "handheld" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Asking for heavy shake on a calm scene. | Vague "shaky"; say subtle, moderate or intense.
- Example: Handheld camera follows a nurse down a hospital corridor, subtle natural shake, small reframings, fluorescent overhead light.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Handheld_camera), [creativehut.org](https://creativehut.org/library/camera-movement/), [flow.google.com](https://flow.google.com/)

## Steadicam follow (steadicam-follow)
- Definition: A body-worn stabilizer lets the operator walk with the camera and still get smooth, floating movement.
- Effect: Smooth, continuous following; the viewer glides with the subject.
- Use when: Long walk-and-talk takes, entering a building, moving through a crowd.
- Phrasing: smooth Steadicam follow behind the character
- Mistakes: Mixing it with handheld; a Steadicam should look almost shake-free.
- Example: Smooth Steadicam follow behind a chef through a loud restaurant kitchen into a dining room, continuous take, warm practical lights.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Steadicam), [creativehut.org](https://creativehut.org/library/camera-movement/)

## Gimbal glide (gimbal-glide)
- Definition: A motorized stabilizer keeps the camera level on three axes while the operator moves.
- Effect: A floating, stabilised look similar to a Steadicam with lighter gear.
- Use when: Run-and-gun tracking, walking reveals, small-crew productions.
- Phrasing: gimbal-stabilised glide moving through the space
- Mistakes: Over-smoothness can look weightless; add a footstep rhythm if you want realism.
- Example: Gimbal-stabilised glide through a crowded street market, camera floating at chest height, afternoon sun, vibrant colors.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Gimbal)

## FPV drone flight (fpv-drone)
- Definition: A first-person-view drone flown fast, banking and diving through tight spaces.
- Effect: Dizzying, kinetic and immersive; impossible camera paths.
- Use when: Fly-throughs, chases, action establishing shots.
- Phrasing: FPV drone shot flying fast and low through the space
- flow: Technique id "fpv-flythrough" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Asking for a perfectly steady frame; FPV is dynamic by nature. | Too many obstacles in a short clip.
- Example: FPV drone shot diving down a forest ravine and skimming over a river, fast and low, banking around tree trunks, morning mist.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/First-person_view_(radio_control)), [flow.google.com](https://flow.google.com/)

## Aerial drone shot (aerial-drone)
- Definition: A drone-carried camera moving smoothly at height, rising, descending or flying forward.
- Effect: Scale, grandeur and a sense of place.
- Use when: Establishing locations, landscapes, reveals of terrain.
- Phrasing: aerial drone shot flying forward over the landscape
- Mistakes: Mixing it up with a crane shot; a drone move is free-form. | Not saying altitude; low, mid or high.
- Example: Aerial drone shot slowly flying forward over a turquoise coastline at sunrise, cliffs below, gentle forward motion.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/)

## Dolly zoom (dolly-zoom)
- Definition: The camera dollies one way while the lens zooms the opposite way, so the subject stays the same size while the background stretches or squeezes.
- Effect: Disorientation, vertigo and sudden realisation.
- Use when: A shocking realisation, fear, or the world changing around a character.
- Phrasing: dolly zoom, the camera pulls back while zooming in so the background stretches
- flow: Technique id "dolly-zoom" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Naming the move but not the direction. | Using it on a subject too far away; the effect depends on distance.
- Example: Dolly zoom on a man in a long hotel corridor, the camera pulls back while zooming in, the hallway stretching behind him, cold green light.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Dolly_zoom), [flow.google.com](https://flow.google.com/)

## Whip pan (whip-pan)
- Definition: A pan so fast the image smears into a blur.
- Effect: Energy; can hide a cut or jump time and place.
- Use when: Transitions, comedic beats, fast action.
- Phrasing: fast whip pan to the right ending on the new subject
- Mistakes: Not saying where it ends, so the model has no target.
- Example: Fast whip pan from a ringing phone to a woman at the door, motion blur between, bright living room light.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Whip_pan), [creativehut.org](https://creativehut.org/library/camera-movement/)

## Locked-off static (locked-off-static)
- Definition: The camera is fixed on a tripod and does not move, with a single framing.
- Effect: Calm, observational, or tension through stillness; lets motion within the frame matter.
- Use when: Dialogue, tableaus, comedy, scenes where subject movement is the point.
- Phrasing: locked-off static camera on a tripod, frame held still
- flow: Technique id "static" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Saying "no camera movement" in negative form on tools that ignore negatives; phrase it positively as "the camera remains still".
- Example: Locked-off static camera on a man waiting at a bus stop in the rain, a single framing for the whole shot, cool blue dusk light.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Tripod_(photography)), [creativehut.org](https://creativehut.org/library/camera-movement/), [flow.google.com](https://flow.google.com/)

## Rack focus pull (rack-focus-pull)
- Definition: Focus is changed during the shot, shifting sharpness from one subject to another.
- Effect: Moves attention and links two things; reveals meaning without cutting.
- Use when: Showing a hidden detail behind the subject, shifting between characters.
- Phrasing: rack focus from the foreground object to the face behind it
- Mistakes: Expecting both sharp at the same time; one must go soft.
- Example: Rack focus from a revolver on the table in the foreground to the man's eyes behind it, shallow depth of field, tungsten lamp light.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Follow_focus)

## Zoom (zoom)
- Definition: The focal length changes during the shot while the camera stays in place, so subject size changes without a perspective shift.
- Effect: Feels like the camera noticing something; can look documentary or retro.
- Use when: Documentary observation, retro 1970s looks, focusing attention.
- Phrasing: slow zoom in on the subject
- kling: Kling cameraControl config field "zoom" (range -10 to 10, others left null) changes field of view; one source says negative narrows and positive widens it, others invert it. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Mistakes: Using it when a physical push-in is meant; the parallax stays flat.
- Example: Slow zoom in on a lone figure at the end of a pier, the harbor flat behind, soft overcast light.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [en.wikipedia.org](https://en.wikipedia.org/wiki/Zoom_lens), [developer.civitai.com](http://developer.civitai.com/orchestration/recipes/kling)

## Crash zoom (crash-zoom)
- Definition: An aggressive, fast zoom toward the subject that stops abruptly.
- Effect: Shock, comedy or punchy emphasis; reads retro.
- Use when: A sudden reveal or a horror/comedy beat. Also works as a snap zoom from a medium shot straight into an extreme close-up of the eyes.
- Phrasing: aggressive crash zoom toward the subject that stops abruptly
- flow: Technique id "crash-zoom" from flow_techniques; pass it as the scene technique in flow_generate. Related id "snap-zoom-eyes": sudden snap zoom from a medium shot into an extreme close-up of the eyes, ending sharp.
- Mistakes: Using it more than once in a clip. | For an eye-focused snap zoom, say it ends perfectly sharp on the eyes.
- Example: Aggressive crash zoom toward a man opening a suitcase, stopping hard on his face, a slight impact shake, hard top light.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [flow.google.com](https://flow.google.com/)

## Dutch roll (dutch-roll)
- Definition: The camera rolls around the lens axis during the shot, tilting the horizon.
- Effect: Disorientation, a world tipping over.
- Use when: Intoxication, nightmares, the moment things go wrong.
- Phrasing: the camera slowly rolls clockwise, tilting the horizon
- kling: Kling cameraControl config field "roll" (range -10 to 10, others left null) rotates around the Z axis, negative counter-clockwise and positive clockwise. Source is a third-party API doc; sign conventions for some axes differ across sources, so test direction on a cheap generation first.
- Mistakes: Mixing it with a static Dutch angle; here the roll is animated.
- Example: The camera slowly rolls clockwise around a woman standing in a mirrored corridor, the horizon tilting, flickering neon light.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [en.wikipedia.org](https://en.wikipedia.org/wiki/Dutch_angle), [developer.civitai.com](http://developer.civitai.com/orchestration/recipes/kling)

## Bullet time (bullet-time)
- Definition: The camera appears to move around a subject while the action is frozen or nearly frozen.
- Effect: Impossible, spectacular view of a frozen moment.
- Use when: Action climaxes, impact moments, stylised hero beats.
- Phrasing: bullet time, the camera orbits a subject frozen mid-air
- flow: Technique id "frozen-time" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Expecting realistic camera arrays; the model approximates the look.
- Example: Bullet time, the camera orbits a martial artist frozen mid-kick, debris hanging in the air, cool studio rim lights.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Bullet_time), [flow.google.com](https://flow.google.com/)

## Snorricam / body mount (snorricam)
- Definition: A camera rigged to the performer's body and facing them, so they stay fixed in frame while the world moves.
- Effect: Disorienting, subjective; conveys panic, drunkenness or alienation.
- Use when: Breakdowns, panic, a character losing control.
- Phrasing: body-mounted camera on the actor, face centred while the background lurches
- Mistakes: Letting the actor's face change between frames; keep it simple.
- Example: Body-mounted camera locked on a man's face as he stumbles through a crowded nightclub, the world swirling behind him, neon strobes.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Snorricam)

## POV walk (pov-walk)
- Definition: A first-person view that walks forward with the character's eyes.
- Effect: Immersion; the viewer is the character.
- Use when: Suspense, exploration, horror.
- Phrasing: first-person POV walking forward, slight head bob
- Mistakes: No cue for whose POV it is, or showing the character's body in a contradicting way.
- Example: First-person POV walking down a candlelit stone staircase, a hand reaching out to trace the wall, slight head bob, dim light.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Point-of-view_shot)

## Reveal shot (reveal-move)
- Definition: A move that starts on one thing, then shifts to uncover the real subject or context.
- Effect: Surprise or a changed understanding.
- Use when: A hidden threat, a big payoff, a joke.
- Phrasing: the camera slides sideways from the wall to reveal a figure behind it
- Mistakes: Not naming what is revealed.
- Example: The camera slides sideways past a curtain to reveal a child sitting alone in an empty theatre, soft spotlight, slow reveal.
- Sources: [creativehut.org](https://creativehut.org/library/camera-movement/), [studiobinder.com](https://www.studiobinder.com/camera-shots/camera-movements/pedestal-shot/)

## Speed ramp (speed-ramp)
- Definition: A single shot that shifts between slow motion and fast motion.
- Effect: Kinetic emphasis on a peak beat.
- Use when: Action highlights and stylised transitions.
- Phrasing: speed ramp, slow motion into a burst of fast motion and slow again
- flow: Technique id "speed-ramp" from flow_techniques; pass it as the scene technique in flow_generate.
- Mistakes: Describing it as a cut; it is one continuous shot.
- Example: A speed ramp on a skateboarder's jump in one continuous take: slow motion, a burst of fast motion at the ledge, then slow motion again on landing, golden hour.
- Sources: [en.wikipedia.org](https://en.wikipedia.org/wiki/Speed_ramping), [flow.google.com](https://flow.google.com/)
