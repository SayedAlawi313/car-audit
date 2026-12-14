# Snackbar make Anchor Hierarchy
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[make Anchor Hierarchy]**: Snackbar needs a suitable parent (CoordinatorLayout) -> Pass the correct root view to Snackbar.make()
- **Source Context:** Generic Android Snackbar attachment
- **Evidence:** Snackbar overlaps BottomNavigationView because it's attached to the wrong DecorView
