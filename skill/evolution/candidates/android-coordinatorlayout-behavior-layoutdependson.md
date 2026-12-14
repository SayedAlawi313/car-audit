# CoordinatorLayout Behavior layoutDependsOn
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[layoutDependsOn Dependency]**: Incorrect dependency causes layout loop -> Only return true for exact views you depend on (e.g. AppBarLayout)
- **Source Context:** Generic Android CoordinatorLayout custom behavior
- **Evidence:** StackOverflowError due to infinite layout measure passes
