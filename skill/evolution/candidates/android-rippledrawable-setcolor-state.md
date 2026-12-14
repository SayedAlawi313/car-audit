# RippleDrawable setColor StateList
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setColor StateList]**: Single color ripple loses pressed state -> Use ColorStateList to define pressed vs default ripple colors
- **Source Context:** Generic Android RippleDrawable coloring
- **Evidence:** Ripple effect is invisible because the pressed state color matches the background
