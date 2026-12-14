# Compose Dynamic Status and Error Banners Missing liveRegion

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { liveRegion = LiveRegionMode.Polite }` (or `Assertive`) to dynamically appearing status or error banner Composables.
- **Source Context:** Jetpack Compose UI Semantics `liveRegion` (all Android API levels).
- **Evidence:** Screen readers do not automatically announce dynamically appearing error messages or status banners in Compose unless `liveRegion` is set.
