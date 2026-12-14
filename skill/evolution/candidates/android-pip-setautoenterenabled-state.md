# PictureInPictureParams setAutoEnterEnabled Without Seamless Resize
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[PictureInPictureParams setAutoEnterEnabled Without Seamless Resize]**: Enabling `PictureInPictureParams.Builder.setAutoEnterEnabled(true)` on Android 12+ (API 31+) without updating `setSourceRectHint()` when the video player layout changes or without disabling it when playback pauses causes jarring PiP transitions or unwanted PiP entry -> Keep `setAutoEnterEnabled(isPlaying)` synchronized with playback state via `setPictureInPictureParams()`, and update `setSourceRectHint()` on layout changes.
- **Source Context:** Generic Android Picture-in-Picture API 31+ audit
- **Evidence:** App enters PiP unexpectedly when paused or animates from stale coordinates when `setAutoEnterEnabled` and `setSourceRectHint` are not updated.
