# CameraX ImageCapture Incorrect EXIF Rotation
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[CameraX ImageCapture EXIF Orientation Loss]**: Saving ImageCapture output to File without preserving target rotation and sensor EXIF metadata causes rotated gallery images on specific OEM devices. -> Set targetRotation on ImageCapture use case matching window display rotation.
- **Source Context:** CameraX ImageCapture rotation
- **Evidence:** Runtime exception and validation trace for android-camerax-image-capture-rotation
