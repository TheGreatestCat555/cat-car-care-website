# Project rules for coding agents

1. Read `ARCHITECTURE.md` before implementing or refactoring a complex feature. Treat it as the repository source of truth.
2. Preserve the durable boundaries: Foreground Experience, Background World, Characters, Systems, and Lab.
3. Do not treat the cat as a background asset. New cat behavior belongs under `src/characters/cat` and communicates through typed inputs/events.
4. Do not couple foreground and background implementations directly. Add or extend a system contract instead.
5. Keep booking, rewards, cart, and other business logic independent from visual quality and animation.
6. Add folders and abstractions only with real implementation. Do not scaffold large trees of empty files.
7. Put experimental controls in `/lab`; do not expose them in the customer experience.
8. Use shared design and z-index tokens. Respect accessibility, responsive behavior, and reduced motion.
9. Do not invent or publish business facts. Keep secrets and customer data out of the client and repository.
10. Before handoff, run `pnpm lint`, `pnpm typecheck`, and `pnpm build` when the environment allows it.
