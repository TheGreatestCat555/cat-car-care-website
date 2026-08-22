# Cat Car Care Architecture

Status: accepted foundation
Last reviewed: 2026-08-16

This document is the source of truth for the project architecture. When an older mockup, experiment, issue, or conversation conflicts with it, this document wins until it is deliberately updated.

## 1. Architectural model

Cat Car Care has five durable product areas:

1. **Foreground Experience** — content and controls the customer directly uses.
2. **Background World** — garage scenes and environmental presentation.
3. **Characters** — interactive actors, beginning with the cat.
4. **Core Systems** — orchestration and business logic shared across visual layers.
5. **Lab** — internal, isolated development and QA surfaces.

Three supporting areas complete the repository:

6. **Assets** — owned visual, audio, font, and data resources.
7. **Tests** — cross-cutting automated verification.
8. **Documentation** — architecture, decisions, and operational guidance.

Visually, the application has three layers:

```text
Foreground UI
Interactive world (cat and selected interactive effects)
Background world (garage, cars, light, water, dust)
```

The cat is never treated as a background asset. It is an independent character with its own state, behavior, sensors, and reactions.

## 2. Canonical project map

This stable conceptual map defines ownership even when a listed sub-area has
not been implemented yet.

```text
Cat Car Care
|
+-- Foreground Experience
|   +-- Site Content
|   +-- UI
|   +-- Booking
|   +-- Services
|   `-- Reward Game
|
+-- Background World
|   +-- Garage
|   +-- Floor Scenes
|   +-- Cars
|   +-- Lighting
|   `-- Environmental Effects
|
+-- Characters
|   `-- Cat
|       +-- Animations
|       +-- State Machine
|       +-- Behaviors
|       +-- Sensors
|       `-- Environment Reactions
|
+-- Core Systems
|   +-- Animation
|   +-- Rewards
|   +-- Booking
|   +-- Cart
|   +-- Performance
|   `-- Analytics
|
+-- Lab
+-- Assets
+-- Tests
`-- Documentation
```

## 3. Current filesystem boundaries

```text
src/
├── app/                  application composition and route selection
├── experience/
│   ├── foreground/       navigation, content, services, forms, booking UI, reward UI
│   └── background/       static/animated world, floor scenes, environment, lighting, particles
├── characters/
│   └── cat/              model, animation, state machine, behavior, sensors, reactions
├── systems/              scene, interaction, rewards, booking, cart, performance, analytics
├── lab/                  deterministic controls and diagnostics for work in progress
├── assets/               source assets and asset ownership guidance
└── styles/               global design tokens
tests/                    cross-cutting test suites and testing policy
docs/                     documentation index and future decision records
```

Only directories backed by real implementation should exist. The lists above describe ownership, not a requirement to create every possible subfolder now.

## 4. Dependency rules

- `app` composes routes and providers; it should not contain feature logic.
- Foreground and background modules do not import each other's internal implementation.
- Cross-layer communication uses typed contracts and systems. For example, foreground changes the active scene through a scene/interaction system; background renders that scene; the cat receives the resulting environment context.
- Characters may consume environment snapshots and publish character events. They do not query arbitrary DOM or feature components.
- Reward UI belongs to foreground; eligibility, probability, anti-abuse, redemption, and persistence belong to a rewards system.
- Booking UI belongs to foreground; booking workflow, validation, transport, and persistence belong to a booking system.
- Business-critical flows must work in every visual quality mode and must not depend on particles, animation, or the cat.
- Shared code is created only after a real second consumer exists. Avoid a generic dumping-ground `utils` directory.

Expected interaction direction:

```text
User -> Foreground -> System contract -> Background / Character
```

Direct cyclic imports across these boundaries are not allowed.

## 5. Cat character

The cat will use a finite state machine rather than scattered conditionals. The initial vocabulary is deliberately small and typed; future states may include sleeping, sitting, walking, running, jumping, playing, cursor watching/hunting, avoiding water, and sneezing.

Sensors translate external signals into character-friendly input, such as cursor proximity, water risk, dust intensity, scroll position, viewport visibility, sound, and environment. Behaviors sequence one or more animations. Environment reactions decide how sensor input affects state.

The state machine must remain deterministic under lab control. Random behavior must accept a controllable random source or seed before it is used for important tests.

## 6. Scene and quality systems

Floor scenes are independent background-world scenes. The currently planned examples are exterior wash, vacuum, wet cleaning, polish/wax, and finished car; names and count may change without changing the boundary.

The performance system exposes three modes:

- `FULL`: complete character and environmental treatment;
- `STANDARD`: reduced secondary animation and effects while retaining the cat;
- `LITE`: minimal effects and potentially static backgrounds, with all essential UI intact.

Quality selection must respect reduced-motion preferences and device capability. It must be observable in the lab and debug mode.

The accepted opening-scene behavior, lighting order and character likeness workflow are defined in `docs/SCENE_SEQUENCE.md`. That document supersedes older mockup-specific intro timing while preserving the boundaries in this architecture.

## 7. Lab and debug mode

`/lab` is an internal development surface, not a customer page. It grows alongside real systems and provides deterministic controls for foreground components, backgrounds, cat states/animations, reward UI, particles, transitions, responsive behavior, and performance.

The initial route is an index only. A lab panel is added when its real subject exists; do not build speculative control panels.

A future `?debug=true` mode may overlay active scene, cat state, FPS, particle count, quality, water intensity, and dust intensity. Debug output must be excluded or disabled in production unless explicitly approved.

## 8. Assets, tests, and documentation

Source-controlled assets belong to the area that owns their meaning. Shared
assets live in `src/assets`; files that must be served unchanged from a public
URL live in `public`. Cat and background-scene assets stay with their owning
feature when those implementations arrive. Every production asset needs a
clear purpose, format, and licensing status.

Feature-local unit and component tests may live beside their implementation.
Cross-feature integration, accessibility, performance, and end-to-end suites
live in `tests`. The lab supports deterministic manual testing; it does not
replace automated tests.

Root documents remain the primary entry points: `README.md`,
`ARCHITECTURE.md`, and `AGENTS.md`. `docs` indexes them and will hold focused
decision records, runbooks, and subsystem documents only when needed.

## 9. Styling and layering

Global primitives live in `src/styles/tokens.css`: brand colors, surfaces, typography scale, spacing, radii, shadows, motion durations, breakpoints (documented for media queries), and z-index layers.

Use semantic z-index tokens. The intended order is background, background effects, character, foreground decoration, foreground content, navigation, dropdowns, modals, notifications, then debug. Arbitrary values such as `999999` are prohibited.

Component styles stay near their owning feature once the project is split further. Tokens should not encode feature-specific choices.

## 10. Delivery rules

- Build accessible, responsive HTML before decorative motion.
- Honor `prefers-reduced-motion`.
- Keep customer data, rewards, payments, and booking server-authoritative when implemented.
- Never place secrets in client code or committed environment files.
- Validate user input at every trust boundary.
- Add tests with behavior: unit tests for state/systems, component tests for UI contracts, and end-to-end tests for critical journeys.
- A complex feature starts with an architecture check: owner, contract, failure mode, quality-mode behavior, accessibility, lab controls, and test strategy.

## 11. Decision process

For a material change, update this document in the same pull request. Record why the boundary changed and what migrates. Prefer small, reversible decisions and incremental modules over speculative scaffolding.

Before implementing a complex feature, answer:

1. Which durable area owns it?
2. What typed contract connects it to other areas?
3. How does it behave in `FULL`, `STANDARD`, `LITE`, and reduced-motion modes?
4. How will it be exercised deterministically in `/lab`?
5. What is the smallest useful implementation and verification plan?
