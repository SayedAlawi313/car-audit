# ConstraintLayout Circular Dependency
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Constraint Circular Dependency]**: Views constraining each other's same axis causes layout infinite loops -> Break circular constraints by anchoring to parent or guidelines
- **Source Context:** Generic Android ConstraintLayout measure
- **Evidence:** StackOverflowError deep in ConstraintWidgetContainer.layout()
