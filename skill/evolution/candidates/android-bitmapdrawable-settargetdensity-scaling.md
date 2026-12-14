# BitmapDrawable setTargetDensity Scaling
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setTargetDensity Scaling]**: Missing target density draws bitmap unscaled -> Always setTargetDensity(resources.displayMetrics) for raw bitmaps
- **Source Context:** Generic Android BitmapDrawable resolution
- **Evidence:** Bitmap renders extremely small on xxhdpi devices
