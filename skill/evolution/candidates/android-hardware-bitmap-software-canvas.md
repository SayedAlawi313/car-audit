# Hardware Bitmap Crash on Software Canvas (API 26+)

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Hardware Bitmap Crash on Software Canvas (API 26+)]**: Drawing a `Bitmap.Config.HARDWARE` bitmap (the default in Coil/Glide on API 26+) onto a software `Canvas` or `LAYER_TYPE_SOFTWARE` view throws `IllegalArgumentException: Software rendering doesn't support hardware bitmaps` -> Disable hardware bitmaps (`allowHardware(false)` in Coil / `disallowHardwareConfig()` in Glide) or copy to `Bitmap.Config.ARGB_8888` before software drawing, and use `PixelCopy` for view snapshots.
- **Source Context:** Generic Android Bitmap.Config.HARDWARE runtime audit
- **Evidence:** Drawing a `Bitmap.Config.HARDWARE` bitmap onto a software `Canvas` throws `IllegalArgumentException: Software rendering doesn't support hardware bitmaps`
