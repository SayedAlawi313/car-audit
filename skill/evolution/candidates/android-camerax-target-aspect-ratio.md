# CameraX Target Aspect Ratio
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[CameraX Config]**: Combining explicit target resolution with `setTargetAspectRatio` -> Triggers initialization exceptions on unsupported devices; use `setTargetAspectRatio` exclusively for consistent aspect ratios.
- **Source Context:** Generic Android CameraX configuration audit
- **Evidence:** CameraX API enforces mutually exclusive target resolution and target aspect ratio parameters.
