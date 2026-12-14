# TransitionManager beginDelayedTransition RecyclerView
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[beginDelayedTransition RecyclerView]**: Calling on RecyclerView causes layout loops -> Exclude RecyclerView from delayed transitions
- **Source Context:** Generic Android TransitionManager animation
- **Evidence:** RecyclerView scroll stutters due to continuous transition invalidations
