# consumeWindowInsets Overlap
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[consumeWindowInsets Overlap]**: Sibling layouts consuming same insets prevents drawing -> Apply insets cleanly to parent or use unconsumed padding modifiers
- **Source Context:** Generic Android WindowInsets edge-to-edge
- **Evidence:** Bottom Navigation Bar overlaps content because ScrollView consumed navigation bar insets
