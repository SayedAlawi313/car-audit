# LayoutTransition enableTransitionType CHANGING
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[enableTransitionType CHANGING]**: Bounds changes aren't animated by default -> Explicitly enable LayoutTransition.CHANGING
- **Source Context:** Generic Android LayoutTransition configuration
- **Evidence:** View bounds snap instantly when sibling view is removed
