# Camera2 CaptureRequest Surface Allocation Release Race
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Camera2 CaptureRequest Surface Allocation Release Race]**: Releasing a Surface attached to an active Camera2 CaptureRequest before calling CameraCaptureSession.stopRepeating() -> Abort repeating capture requests and wait for session onClosed callbacks before closing or tearing down target output surfaces.
- **Source Context:** Generic Android Camera2 hardware pipeline audit
- **Evidence:** Closing target surface objects while Camera2 capture sessions actively submit repeating requests causes native camera driver crashes and hardware buffer corruption.
