# Testing strategy

Cat Car Care will use the smallest test layer that proves the behavior being
added:

- unit tests for state machines, reward rules, validation, and pure systems;
- component tests for foreground controls and accessibility contracts;
- integration tests for communication through system contracts;
- end-to-end tests for inquiry, booking, cart, reward redemption, and other
  critical customer journeys;
- performance checks for quality-mode budgets and animated scenes.

Feature-local tests may live beside their implementation. Cross-feature suites
belong in this directory.

No test runner is installed yet because the current foundation contains only
contracts and a minimal lab route. Add the runner with the first behavior that
needs automated verification, and document its commands in the root README.
The `/lab` route supports deterministic manual and exploratory testing but is
not a substitute for automated coverage.
