# CameraManager openCamera Access
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[CameraAccessException]**: Opening camera in background throws access exception -> Catch CameraAccessException and request foreground
- **Source Context:** Generic Android CameraManager initialization
- **Evidence:** android.hardware.camera2.CameraAccessException: CAMERA_DISCONNECTED (2)
