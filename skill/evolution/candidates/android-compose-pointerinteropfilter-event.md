# Compose pointerInteropFilter cancel
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[pointerInteropFilter Cancel]**: Missing ACTION_CANCEL handling leaves legacy views in pressed state -> Handle ACTION_CANCEL identically to ACTION_UP
- **Source Context:** Generic Android Compose Pointer Interop
- **Evidence:** Legacy View remains visually pressed after scrolling in Compose parent
