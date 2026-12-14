# ScaleDrawable setLevel Zero
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setLevel Zero]**: Level 0 makes the drawable invisible -> Set level > 0 (e.g. 10000 for 100% scale) to display
- **Source Context:** Generic Android ScaleDrawable visibility
- **Evidence:** ScaleDrawable is completely invisible despite correct bounds
