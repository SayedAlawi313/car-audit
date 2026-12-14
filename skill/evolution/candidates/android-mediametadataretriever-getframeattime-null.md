# MediaMetadataRetriever.getFrameAtTime() Returning null on Audio-Only or Corrupt Streams

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always null-check the `Bitmap?` returned by `MediaMetadataRetriever.getFrameAtTime()`, and pass `OPTION_CLOSEST` (or use `getScaledFrameAtTime()` on API 27+) when keyframe snapping is undesirable.
- **Source Context:** Android `MediaMetadataRetriever.getFrameAtTime()` (API 10+).
- **Evidence:** `getFrameAtTime()` returns `null` when no video frame exists or decoding fails, causing `NullPointerException` if dereferenced without a null check.
