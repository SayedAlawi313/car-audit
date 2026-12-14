# ExoPlayer DRM Session Expiration
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[DrmSession Expiration]**: DRM keys expiring in background halt playback -> Implement DrmSessionManager fallback or renew keys proactively
- **Source Context:** Generic Android Media3 DRM
- **Evidence:** Playback of protected content stops randomly after 45 minutes in the background
