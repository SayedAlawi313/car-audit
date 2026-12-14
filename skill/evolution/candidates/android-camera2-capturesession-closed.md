# CameraCaptureSession closed
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[CaptureSession Closed]**: Requesting capture on a closed session throws -> Catch IllegalStateException or manage session lifecycle tightly
- **Source Context:** Generic Android Camera2 CaptureSession
- **Evidence:** java.lang.IllegalStateException: Session has been closed; further changes are illegal.
