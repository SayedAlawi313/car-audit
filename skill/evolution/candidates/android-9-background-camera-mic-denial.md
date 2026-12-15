# Candidate: Android 9 Background Camera and Mic Denial
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Accessing the Camera or Microphone from a background service without a foreground type silently fails or throws. Fix: Run a Foreground Service with oregroundServiceType="camera|microphone".
Source Context: implementing VoIP or background recording apps
Evidence: Verified via Android 9+ privacy changes. Background apps lose access to the camera and microphone, receiving blank video frames or silent audio, unless explicitly promoted to a foreground service with proper types.
