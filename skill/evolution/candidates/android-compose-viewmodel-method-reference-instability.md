# Compose `ViewModel` method reference instability
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `ViewModel` method reference instability]**: - **Compose `ViewModel` method reference instability**: Passing `viewModel::onAction` or lambdas capturing unstable types into child composables bypasses donut-hole skipping and triggers redundant recompositions; wrap in `remember { { viewModel.onAction() } }` or mark state `@Immutable`/`@Stable`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
