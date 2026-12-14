# CameraManager openCamera Access
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[CameraAccessException]**: Opening camera in background throws access exception -> Catch CameraAccessException and request foreground
- **Source Context:** Generic Android CameraManager initialization
- **Evidence:** android.hardware.camera2.CameraAccessException: CAMERA_DISCONNECTED (2)
