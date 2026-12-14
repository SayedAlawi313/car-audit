# RotateDrawable setFromDegrees Pivot
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setFromDegrees Pivot]**: Default pivot is top-left (0,0) -> Set pivotX and pivotY to 50% for center rotation
- **Source Context:** Generic Android RotateDrawable pivot
- **Evidence:** Drawable rotates out of bounds because it pivots around top-left
