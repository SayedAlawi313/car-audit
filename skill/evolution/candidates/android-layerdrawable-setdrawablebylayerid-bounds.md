# LayerDrawable setDrawableByLayerId Bounds
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setDrawableByLayerId Bounds]**: Replacement drawable loses bounds -> Call setBounds on the new drawable before replacing
- **Source Context:** Generic Android LayerDrawable mutation
- **Evidence:** Dynamically replaced layer in LayerDrawable is invisible (0x0 bounds)
