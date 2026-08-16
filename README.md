# Cat Car Care

Cat Car Care is an interactive automotive-detailing experience. The repository is intentionally being built from architecture outward: the customer-facing site, background world, cat character, business systems, and internal lab remain separate as the project grows.

`ARCHITECTURE.md` is the source of truth for implementation decisions. Read it before adding a complex feature or changing a module boundary.

## Current scope

This repository currently contains:

- a Vite + React + TypeScript application;
- the existing marketing-page prototype;
- a minimal `/lab` route for isolated development and QA;
- centralized CSS design and motion tokens;
- initial contracts for scenes, quality modes, and the cat state machine;
- lint, type-check, and production-build commands.

The full animated garage, floor scenes, reward engine, booking backend, and advanced cat behavior are intentionally not implemented yet.

## Local development

Requirements: Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open the main experience at `/` and the internal laboratory at `/lab`.

Before committing:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Project map

```text
src/
├── app/                  # Composition and routing
├── experience/
│   ├── foreground/       # Customer-facing UI and interaction
│   └── background/       # Garage/world presentation
├── characters/cat/       # Cat model, states, behavior, sensors
├── systems/              # Cross-feature orchestration and business logic
├── lab/                  # Isolated development and QA surfaces
├── assets/               # Shared source-controlled assets
└── styles/               # Shared design tokens
tests/                    # Cross-cutting automated verification
docs/                     # Documentation index and decision records
```

Folders are added only when they contain real code. The future map belongs in `ARCHITECTURE.md`, not as hundreds of empty placeholders.

Documentation starts at [`docs/README.md`](docs/README.md). Testing ownership
is described in [`tests/README.md`](tests/README.md), and asset placement rules
live in [`src/assets/README.md`](src/assets/README.md).

## Business content and launch safety

Editable operational content currently lives in `src/content.ts`. Do not publish invented contact, pricing, availability, policy, or service-area information.

Before launch, confirm all business details, connect the inquiry form to an approved secure provider/backend, add privacy and terms pages, replace placeholder sitemap/robots origins, and decide on analytics and data retention. No payments, customer-data storage, analytics, or production booking service are included today.
