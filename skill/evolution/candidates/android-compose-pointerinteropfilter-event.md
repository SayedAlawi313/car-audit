# Compose pointerInteropFilter cancel
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[pointerInteropFilter Cancel]**: Missing ACTION_CANCEL handling leaves legacy views in pressed state -> Handle ACTION_CANCEL identically to ACTION_UP
- **Source Context:** Generic Android Compose Pointer Interop
- **Evidence:** Legacy View remains visually pressed after scrolling in Compose parent
