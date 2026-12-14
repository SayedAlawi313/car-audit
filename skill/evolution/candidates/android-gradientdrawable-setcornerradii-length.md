# GradientDrawable setCornerRadii Length
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setCornerRadii Length]**: Array must have exactly 8 values -> Pass float[8] (4 corners * x/y) to avoid ArrayIndexOutOfBounds
- **Source Context:** Generic Android GradientDrawable shaping
- **Evidence:** java.lang.ArrayIndexOutOfBoundsException: length=4; index=4
