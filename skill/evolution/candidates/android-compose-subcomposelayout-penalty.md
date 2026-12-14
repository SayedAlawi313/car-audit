# Compose SubcomposeLayout Penalty
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[SubcomposeLayout Penalty]**: Overusing SubcomposeLayout blocks main thread layout -> Use standard Layout or BoxWithConstraints if subcomposition isn't strictly required
- **Source Context:** Generic Android Compose Custom Layout
- **Evidence:** Trace shows layout pass taking > 16ms due to deep SubcomposeLayout nesting
