# SpringAnimation stiffness validation
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[SpringAnimation Stiffness]**: Stiffness <= 0 crashes -> Ensure stiffness is strictly positive before starting animation
- **Source Context:** Generic Android SpringAnimation
- **Evidence:** java.lang.IllegalArgumentException: Spring stiffness constant must be positive.
