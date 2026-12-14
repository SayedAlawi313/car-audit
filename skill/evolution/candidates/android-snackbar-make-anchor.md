# Snackbar make Anchor Hierarchy
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[make Anchor Hierarchy]**: Snackbar needs a suitable parent (CoordinatorLayout) -> Pass the correct root view to Snackbar.make()
- **Source Context:** Generic Android Snackbar attachment
- **Evidence:** Snackbar overlaps BottomNavigationView because it's attached to the wrong DecorView
