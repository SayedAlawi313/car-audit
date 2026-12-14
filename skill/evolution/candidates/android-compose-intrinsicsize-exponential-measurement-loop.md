# Compose `IntrinsicSize` exponential measurement loop
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `IntrinsicSize` exponential measurement loop]**: - **Compose `IntrinsicSize` exponential measurement loop**: Using `IntrinsicSize.Min`/`Max` inside `LazyColumn` items or deeply nested layouts triggers exponential speculative pre-measurement passes and frame drops; use `weight()`/`fillMaxWidth()` or hoist dimensions.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
