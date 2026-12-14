# CoordinatorLayout Behavior layoutDependsOn
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[layoutDependsOn Dependency]**: Incorrect dependency causes layout loop -> Only return true for exact views you depend on (e.g. AppBarLayout)
- **Source Context:** Generic Android CoordinatorLayout custom behavior
- **Evidence:** StackOverflowError due to infinite layout measure passes
