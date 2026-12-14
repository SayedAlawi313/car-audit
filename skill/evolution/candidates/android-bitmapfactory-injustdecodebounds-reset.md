# BitmapFactory.Options.inJustDecodeBounds Not Reset to false Before Decode

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always reset `options.inJustDecodeBounds = false` before calling `BitmapFactory.decodeStream()`, `decodeFile()`, or `decodeResource()` when reusing a `BitmapFactory.Options` instance.
- **Source Context:** Android `android.graphics.BitmapFactory.Options` two-pass dimension-and-decode pattern (all Android API levels).
- **Evidence:** Reusing a `BitmapFactory.Options` instance with `inJustDecodeBounds = true` causes the subsequent decode call to return `null` instead of a `Bitmap`.
