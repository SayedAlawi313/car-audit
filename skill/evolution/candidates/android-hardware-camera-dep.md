# android.hardware.Camera Deprecated
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Hardware Camera Deprecated]**: Fails on modern HALs -> Migrate legacy Camera1 API to CameraX or Camera2
- **Source Context:** Generic Android Camera Hardware
- **Evidence:** Hardware abstraction layer crashes on initialization of legacy Camera API
