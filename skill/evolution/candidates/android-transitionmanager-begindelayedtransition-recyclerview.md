# TransitionManager beginDelayedTransition RecyclerView
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[beginDelayedTransition RecyclerView]**: Calling on RecyclerView causes layout loops -> Exclude RecyclerView from delayed transitions
- **Source Context:** Generic Android TransitionManager animation
- **Evidence:** RecyclerView scroll stutters due to continuous transition invalidations
