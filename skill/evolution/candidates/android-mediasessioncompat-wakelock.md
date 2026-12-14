# MediaSessionCompat Wake Locks
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Media Playback]**: Failing to release internal WakeLocks when MediaSessionCompat stops playing -> Keeps the device CPU awake indefinitely causing severe battery drain; ensure proper teardown in onStop or onDestroy.
- **Source Context:** Generic Android Media Session lifecycle audit
- **Evidence:** MediaSessionCompat implicitly acquires partial wake locks during active playback that must be released.
