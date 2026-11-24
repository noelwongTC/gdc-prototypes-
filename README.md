# gdc-prototypes

Clickable prototypes for GDC back-office modules, built from their PRDs.

## Layout

- `shared/`: Janus-based tokens, component kit, formatting helpers, shared limits. Used by every prototype.
- `shared/tokens/`: read-only snapshots taken from Janus and LCBO (values, component map, known deviations).
- `prototypes/gdc-order-history/`: Order History module.
  - `config/`: requirements config (from the PRD), tracker seed, PRD versions.
  - `src/`: module screens (`app.jsx`) and mock API (`api.js`).
  - `smoke.mjs`, `nav.mjs`: headless checks of the main flows.
  - `dist/`: built single-page prototype (not committed).

## Rules

- The PRD is the single source of truth. Change path: tracker row, PM decision (Agreed), PRD version bumped, then the prototype follows.
- A change to `shared/` must be noted in every affected module's tracker.
- Janus and LCBO are read-only references. Nothing here writes to them.

## Build and test

    npm install
    npm run build:order-history
    npm run test:order-history

## Tags

- `gdc-oh-prd-v1.0`: PRD version the Order History config was built from.
- `gdc-oh-proto-0.x`: prototype releases.
