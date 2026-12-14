# BitmapDrawable setTargetDensity Scaling
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setTargetDensity Scaling]**: Missing target density draws bitmap unscaled -> Always setTargetDensity(resources.displayMetrics) for raw bitmaps
- **Source Context:** Generic Android BitmapDrawable resolution
- **Evidence:** Bitmap renders extremely small on xxhdpi devices
