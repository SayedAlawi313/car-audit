# Compose ScrollState.maxValue Returning Int.MAX_VALUE Before First Layout

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Guard `scrollState.maxValue != Int.MAX_VALUE` before comparing `scrollState.value` against `scrollState.maxValue` (or calling `animateScrollTo(maxValue)`) in Compose.
- **Source Context:** Jetpack Compose Foundation `ScrollState` (all Android API levels).
- **Evidence:** `ScrollState.maxValue` is initialized to `Int.MAX_VALUE` until the first measure/layout pass completes, causing initial-composition checks or scroll-to-bottom logic to misbehave.
