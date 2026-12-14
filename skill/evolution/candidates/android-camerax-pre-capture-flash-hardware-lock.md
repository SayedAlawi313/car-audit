# CameraX Pre-Capture Flash Hardware Lock
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[CameraX Pre-Capture Flash Hardware Lock]**: - **CameraX Pre-Capture Flash Hardware Lock**: Unbinding `CameraProvider` or popping the camera screen while `ImageCapture` is mid-flash AE/AF pre-capture can hang the Camera HAL until reboot -> Await `OnImageSavedCallback` or `onError` before calling `unbindAll()` or navigating away.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
