# Candidate: Wear Compose TransformingLazyColumn Item Key Stability
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Omitting stable item keys or passing ephemeral IDs in Wear Compose TransformingLazyColumn items block causes scroll position resets to index 0 on recomposition. Provide stable unique keys matching underlying model identity.
Source Context: Wear OS Material 3 list component layout
Evidence: Scroll state resets to top index 0 during item updates when positional default keys are evaluated on recomposition
