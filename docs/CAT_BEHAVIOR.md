# Cat Car Care — cat behavior specification

Status: accepted direction; staged implementation

This document records the intended character logic. It does not imply that every animation is already implemented. The cat remains an independent character under `src/characters/cat`; the garage, foreground UI and business systems must not depend on a particular cat mesh.

## Current implementation checkpoint

The current site contains a separate procedural 3D prototype with basic volume, eyes, blinking and restrained pointer-driven head movement. It is a structural proof that the cat can exist independently in the scene. It is not yet the approved likeness model from the reference photographs and has no production rig, locomotion, stretch, prop interaction or pounce animation.

The likeness workflow remains: static multi-angle model, owner review and proportion corrections, web materials and optimisation, production skeleton, core poses, then behavior sequences.

## Opening and first idle loop

1. The cat begins seated on the cabinet in one stable authored location with closed eyes.
2. During the opening light sequence it wakes, opens its eyes toward the viewer and begins natural slow blinking.
3. Roughly 3–5 seconds after the intro reaches `READY`, the cat performs one full-body feline stretch: front paws and head extend forward, the spine curves, the hips rise and the tail counterbalances.
4. An optional authored branch lets a paw brush a small bottle or container. This must be a deliberate animation/event with a known landing path, not an uncontrolled physics simulation.
5. The cat transitions continuously back into a seated pose, looks to both sides and settles into an idle loop. No teleport, pose reset or visible snapping is allowed.

The stretch plays at most once per page visit. It must not obscure Book Now, service cards or form controls.

## Engagement and pointer interest

The cat does not wait for a guessed universal “average session duration.” Eligibility uses observable engagement signals:

- the page is visible and focused;
- the cat is currently inside the viewport;
- the user has interacted by moving a pointer, tapping, scrolling or focusing content;
- no modal, form entry or critical booking action is active;
- quality mode, reduced-motion and device capability allow the behavior.

Initial tuning values for `/lab` and later analytics validation:

- interest eligibility begins after 12–25 seconds of active, visible engagement;
- one seeded probability check per eligibility window chooses whether the cat starts watching the pointer;
- start with a 30–40% chance to enter `WATCHING_POINTER`, not 10–15%, because the later pounce has its own conditional probability;
- after 4–8 seconds of sustained visible tracking, the cat either loses interest or enters `STALKING_POINTER`;
- start the actual glass-pounce branch at approximately 10–15% of qualified stalking episodes, with a strict once-per-session maximum and a cooldown for all attention behaviors.

These are experiment defaults, not business facts. They must be configurable and deterministic in `/lab`, then tuned from privacy-respecting aggregate events rather than invented assumptions.

## Hunt and glass-pounce sequence

When the pounce branch is selected:

1. Eye and head tracking becomes more focused.
2. Pupils widen within biologically plausible lighting limits.
3. The body lowers into a hunting crouch; shoulders, hips and tail prepare the jump.
4. The cat jumps toward the pointer target and appears to meet the viewer-side glass plane rather than leaving the 3D world.
5. A restrained contact reaction communicates the transparent barrier without shaking the whole interface or blocking controls.
6. The cat recovers with a brief surprised or embarrassed reaction, turns away or flicks its tail, and returns through continuous locomotion to a valid scene position.

The effect must remain charming rather than violent or frustrating. It never changes the real cursor, clicks on behalf of the user, prevents navigation or covers an active form.

## Desktop, touch and accessibility

- Desktop may use continuous pointer position only while the pointer and cat share a visible scene.
- Touch devices have no persistent cursor. A tap may create a short-lived, non-interactive interest target, but the cat must not chase every tap or delay the tapped control.
- Keyboard use does not create a hunt target.
- `prefers-reduced-motion` disables stretch, prop knock, stalking and pounce; the cat remains in a calm final pose with essential UI immediately available.
- `LITE` uses a static or minimal cat. `STANDARD` permits blink, gaze and a simplified stretch. `FULL` permits the complete qualified behavior set.
- A user-facing motion preference and a session-level “calm cat” escape hatch should be available before advanced behavior ships.

## State-machine direction

The planned vocabulary is:

```text
SLEEPING -> WAKING -> IDLE -> STRETCHING -> LOOKING_AROUND -> IDLE
IDLE -> WATCHING_POINTER -> IDLE
WATCHING_POINTER -> STALKING_POINTER -> IDLE
STALKING_POINTER -> POUNCING_GLASS -> RECOVERING -> RETURNING -> IDLE
```

Water, dust and later scene-specific reactions remain independent interrupts governed by explicit priority rules. Random decisions receive a seeded random source so every branch can be reproduced in `/lab` and tests.

## Performance budget and implementation rules

- Use one web-optimised skinned mesh and one animation graph; do not swap independent cat images for each pose.
- Prefer authored animation clips and lightweight collision/event markers over continuous rigid-body simulation.
- Compress geometry and textures, cap device pixel ratio, lazy-load nonessential behavior clips and pause animation when the page or cat is not visible.
- Keep pointer sensing and state decisions outside the render loop. The render loop only interpolates the already-decided pose and gaze target.
- Advanced behavior must never be required for content, booking, navigation or accessibility.
- Validate responsiveness on representative low- and mid-range phones. The target is an interaction response within the “good” INP threshold and stable frame pacing in each quality mode.

## Acceptance gates

1. Static likeness is approved before the production rig.
2. The base rig passes sitting, standing, stretch and return-to-idle deformation review.
3. Every transition is continuous and reproducible in `/lab`.
4. The intro and booking experience work with the cat disabled.
5. Pointer behavior never intercepts or fabricates user input.
6. Performance selects or downgrades quality without breaking essential content.
