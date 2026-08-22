# Cat Car Care — opening scene specification

Status: accepted direction
Priority: replaces earlier intro timing and visibility decisions

## Visual language

- Deep black is the unlit world, with restrained charcoal gradients rather than a flat black fill.
- Green and white are the principal illuminated colors.
- Reflections, falloff, shadows and material response must come from scene lights in `FULL` mode, not from swapping a dark image for a bright image.
- The foreground remains usable without WebGL in reduced-motion and future `LITE` modes.

## Canonical sequence

1. The first frame is black.
2. The Cat Car Care logo fades in at the upper-left on every viewport. No other interface is visible yet.
3. The separate cat wakes and opens its eyes. The eye response should resemble real feline retroreflection, not two flat graphic dots. After waking, the cat remains alert and blinks slowly.
4. The Aston Martin DB11 position/daytime lights ignite. They provide a restrained local highlight rather than a full headlight beam.
5. Approximately 0.2 seconds later, the green underbody light appears and affects the floor, lower bodywork and nearby surfaces.
6. Approximately 0.4 seconds later, garage fixtures begin their staged ignition. Local light reveals the roof, bonnet, cat, cabinet, bottles, walls and reflective floor while leaving unlit regions dark.
7. The green wall sign ignites and casts a soft green contribution onto the nearby wall and objects.
8. Only after the lighting sequence is complete do the remaining foreground elements appear: Book Now, service-area line, headline, supporting copy, prices and three service cards. They rise slightly, sharpen from blur and use small staggered delays.

The target duration from the first black frame to usable final UI is 2.0–2.5 seconds. The timing may be tuned in `/lab`, but the order above does not change. A click, tap, Enter, Space or Escape during the intro completes the sequence immediately without replaying intermediate phases. The first gesture used to skip must not accidentally activate a control that was still hidden. Reduced motion skips the timed performance and renders the final usable state immediately.

## Character ownership

The cat is a separate character under `src/characters/cat`. Its model, state and behavior must not be baked into the garage image. Scene systems provide typed environment/phase input; the cat owns blinking, gaze, pose and future movement.

The accepted post-intro character loop, pointer-interest rules and future pounce are specified in [`CAT_BEHAVIOR.md`](CAT_BEHAVIOR.md).

## Cat reference profile

The first likeness target is a recognisable short-haired graphite-grey cat with:

- a compact but not round body and a clear shoulder-to-hip taper;
- relatively long, slim front legs;
- a long, full tail with a slightly fuller tip;
- large, widely set triangular ears;
- pale yellow-green eyes with vertical pupils;
- a broad upper muzzle, dark grey nose and characteristic serious eye expression;
- dense, uniform charcoal/graphite coat with subtle warm variation in direct light.

Likeness approval happens before detailed rigging. The order is: static model and multi-angle review, proportion/face corrections, web optimisation and materials, then skeleton, blinking, eye/ear motion and later behaviours.

## Vehicle lighting reference

The scene direction uses the Aston Martin DB11 family shown in the approved workshop composition. Its front lighting treatment includes integrated LED daytime-running/position lighting. The intro uses the low-intensity position/DRL appearance, not dipped or high beams.

## Acceptance checks

- No foreground UI except the upper-left logo appears before the final UI phase.
- Lights reveal nearby geometry with falloff and shadows; the whole frame does not brighten uniformly.
- The cat can be removed or replaced without editing the background world.
- Booking and service content remain accessible when motion or 3D is unavailable.
- Desktop, tablet and phone compositions keep the logo at the upper-left and do not require an early Book Now button.
