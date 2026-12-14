# GradientDrawable setCornerRadii Length
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setCornerRadii Length]**: Array must have exactly 8 values -> Pass float[8] (4 corners * x/y) to avoid ArrayIndexOutOfBounds
- **Source Context:** Generic Android GradientDrawable shaping
- **Evidence:** java.lang.ArrayIndexOutOfBoundsException: length=4; index=4
