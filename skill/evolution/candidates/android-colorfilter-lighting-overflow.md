# LightingColorFilter color overflow
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[LightingColorFilter]**: Multiplicative alpha channel overflow corrupts output -> Ensure alpha channel in color is properly masked (0xFF)
- **Source Context:** Generic Android LightingColorFilter
- **Evidence:** Drawable turns completely white unexpectedly due to alpha integer overflow
