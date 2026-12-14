# RippleDrawable setColor StateList
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setColor StateList]**: Single color ripple loses pressed state -> Use ColorStateList to define pressed vs default ripple colors
- **Source Context:** Generic Android RippleDrawable coloring
- **Evidence:** Ripple effect is invisible because the pressed state color matches the background
