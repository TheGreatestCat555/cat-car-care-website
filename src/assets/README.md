# Asset ownership

Use this directory for shared assets that are imported and processed by the
application build, such as common textures, icons, fonts, and data files.

Placement rules:

- URL-stable files served unchanged belong in `public`.
- Cat-specific models, sprites, and animations belong with
  `src/characters/cat` once implemented.
- Background-scene assets belong with their owning scene once implemented.
- A genuinely shared asset belongs here only after it has more than one owner.

Before committing a production asset, verify its source, license, intended use,
optimized format, and accessible alternative where applicable. Do not use this
directory as storage for unused experiments or raw exports.
