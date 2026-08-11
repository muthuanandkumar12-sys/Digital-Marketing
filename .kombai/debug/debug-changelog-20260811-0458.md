## Changes Made

### 1. Removed all-or-nothing reduced-motion listener gate
- **File:** `components/skill-pill.tsx`
- **Change:** Replaced `gsap.matchMedia()` callback gating with direct `useLayoutEffect` setup. Reduced-motion users still receive a lower-intensity interaction instead of having all hover listeners skipped.
- **Revert:** Restore the previous `gsap.matchMedia()` setup and remove the direct `window.matchMedia()` intensity values.

### 2. Made hover bindings deterministic
- **File:** `components/skill-pill.tsx`
- **Change:** Bind `pointerenter`, `pointerleave`, `focusin`, and `focusout` directly after refs are mounted. Keep per-card timelines and cleanup local to each card.
- **Revert:** Restore the previous media callback event binding block.

### 3. Made the sweep geometry explicit
- **File:** `app/globals.css`
- **Change:** Replaced the Tailwind arbitrary inset class reliance with explicit `top`, `right`, `bottom`, and `left` values for `.skill-pill__sweep`.
- **Revert:** Remove the explicit inset properties and restore the arbitrary inset utility on the sweep span.

## Revert Status
- [x] Change 1 - Reduced-motion gate
- [x] Change 2 - Hover bindings
- [x] Change 3 - Sweep geometry
