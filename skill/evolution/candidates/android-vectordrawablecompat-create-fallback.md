# VectorDrawableCompat create Fallback
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[create Fallback]**: VectorDrawable crashes on pre-API 21 -> Use VectorDrawableCompat.create() for backward compatibility
- **Source Context:** Generic Android VectorDrawable parsing
- **Evidence:** android.content.res.Resources$NotFoundException: File res/drawable/icon.xml from drawable resource ID ...
