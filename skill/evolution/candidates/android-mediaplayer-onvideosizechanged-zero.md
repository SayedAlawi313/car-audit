# MediaPlayer.OnVideoSizeChangedListener Dividing by Zero When height == 0

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Guard `width > 0 && height > 0` inside `MediaPlayer.OnVideoSizeChangedListener.onVideoSizeChanged()` before computing aspect ratios.
- **Source Context:** Android `MediaPlayer.OnVideoSizeChangedListener` (all Android API levels).
- **Evidence:** `onVideoSizeChanged(mp, width, height)` can be invoked with `width == 0` or `height == 0` during reset or audio-only streams, causing `ArithmeticException` or `NaN` layout sizes when dividing by `height`.
