# Compose LookaheadScope State
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[LookaheadScope State]**: Mutating state during lookahead pass causes infinite measure cycles -> Only read state during lookahead, do not write
- **Source Context:** Generic Android Compose Lookahead Layout
- **Evidence:** App ANR due to continuous invalidation loops in LookaheadScope
