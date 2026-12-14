# RemoteViews setImageViewBitmap Memory
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[setImageViewBitmap Memory]**: High-res bitmap in RemoteViews exhausts memory -> Load downsampled image from FileProvider URI instead of raw bitmap
- **Source Context:** Generic Android RemoteViews bitmap scaling
- **Evidence:** Widget fails to load image and logcat shows FAILED BINDER TRANSACTION
