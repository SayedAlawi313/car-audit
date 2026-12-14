# Compose Custom Layout Intrinsic Measurement Recursion
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Compose Custom Layout Intrinsic Measurement Recursion]**: Querying child composable intrinsic dimensions inside Layout measure policy calculations without checking measurement pass constraints -> Cache intrinsic measurement results and avoid circular parent-child dimension dependencies in custom layout composables.
- **Source Context:** Generic Android Jetpack Compose custom layout measurement audit
- **Evidence:** Circular intrinsic dimension queries in custom Layout measure blocks trigger infinite recursion loops during layout measure passes.
