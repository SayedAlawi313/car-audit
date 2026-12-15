# Candidate: Camera2 StateCallback onError Session Leak
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Omitting CameraDevice close inside CameraDevice StateCallback onError leaves camera hardware locked until system reboot. Always call device close in onError before attempting reconnect routines.
Source Context: Native Android Camera2 hardware manager
Evidence: CameraAccessException ERROR_CAMERA_IN_USE thrown on subsequent openCamera calls when onError fails to close camera device
