# Gilded Rose Kata — Agent Guide

All development runs inside the container. **Never run npm/node directly on the host.**

Build image first: `podman build -t kata-gilded-rose .`

| Command | Action |
|---|---|
| `podman run --rm kata-gilded-rose npm test` | Run all tests (Vitest) |
| `podman run --rm kata-gilded-rose npm run lint` | ESLint check |
| `podman run --rm kata-gilded-rose npm run test:mutation` | Stryker mutation testing (~1 min) |
| `podman run --rm kata-gilded-rose npm run build` | TypeScript compile |
| `podman run --rm -v $(pwd)/src:/app/src kata-gilded-rose npm test` | Tests with live mount (no rebuild needed) |

## Key quirks

- **Tests import with `.js` extension**: `import { Item } from "./gilded-rose.js"` — required by Vitest with ESNext moduleResolution.
- **`items` is a mutable module-level singleton**: tests **must** clear it in `beforeEach` via `items.length = 0` — there is no reset/clear function.
- **ESLint uses flat config** (`eslint.config.js`), not `.eslintrc`.
- **Mutation testing**: current score **100%** (51 mutants, 0 survived). Code is `Math.min`/`Math.max` for quality clamping with type-based branching. The `array initialization` describe must be first in the test file (no `beforeEach` to detect ArrayDeclaration mutants).

## Architecture

- `src/gilded-rose.ts` — single file: `Item` class + `updateQuality()` function + `items` singleton array. This is the refactoring target.
- `src/gilded-rose.test.ts` — test file (Vitest, globals enabled).
- `src/` only — no subdirectories, no other modules.
