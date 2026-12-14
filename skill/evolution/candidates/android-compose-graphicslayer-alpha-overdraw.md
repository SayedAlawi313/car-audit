# graphicsLayer Alpha Overdraw
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[graphicsLayer Alpha]**: Animating alpha with multiple children causes overlapping transparency rendering -> Apply graphicsLayer { alpha = x } on the parent container
- **Source Context:** Generic Android Compose GraphicsLayer
- **Evidence:** Transparent overlapping elements double-render their intersection when fading out
