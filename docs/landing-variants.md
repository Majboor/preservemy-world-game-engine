# Landing / start-hero A/B variants

The start overlay — the first screen a player sees while the world streams in — ships in
two interchangeable layouts, selectable at runtime via a `variant` query parameter. No
build flag, env var, or redeploy is required; append the parameter to any URL.

| Variant | URL | Layout | Headline | Primary CTA |
| ------- | --- | ------ | -------- | ----------- |
| **A** (default) | `/` or `/?variant=a` | Compact card anchored bottom-center | "Experimental 3D reconstruction demo" | 3-up action grid (Watch route · Align · Config) + Play |
| **B** | `/?variant=b` | Centered marketing hero | "Fly real worlds. / No install. Just the sky." | Single dominant **Launch flight** button, utility actions demoted to a ghost row |

Both variants share the same live point-cloud preview, load-status line, and progress
bar, and are driven by the identical set of props/handlers — they differ only in copy,
composition, and CTA hierarchy, which is exactly what you want to measure in an A/B test.

## How it works

- `src/lib/variant.ts` — `readVariant()` parses `?variant=` from the URL (SSR-safe,
  defaults to `"a"`, ignores unknown values).
- `src/components/StartOverlay.tsx` — when `readVariant() === "b"` it delegates to the
  variant-B component, forwarding all props unchanged; otherwise it renders variant A as
  before.
- `src/components/StartOverlayVariantB.tsx` — the alternate hero. Same prop contract as
  `StartOverlay`, so the two are drop-in interchangeable.
- Styles live under the additive `.startup--b` / `.startup-b*` selectors in
  `src/styles.css` and reuse the existing neon-HUD tokens (no overrides of variant A).

## Sharing a variant

Because the toggle is URL-based, you can hand a friend a room/share link with
`?variant=b` appended and they land straight in that experience. To wire it into an
actual split test, route a percentage of traffic to `?variant=b` at the edge (or set it
from an experiment cookie) and read your existing analytics against the two paths.

## Adding a variant C

1. Add a new component with the same prop signature as `StartOverlay`.
2. Extend `ExperienceVariant` and the check in `readVariant()` to accept the new value.
3. Add a `else if` delegation branch in `StartOverlay`.
4. Append `.startup--c` styles.
