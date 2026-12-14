# RemoteViews setImageViewBitmap Memory
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setImageViewBitmap Memory]**: High-res bitmap in RemoteViews exhausts memory -> Load downsampled image from FileProvider URI instead of raw bitmap
- **Source Context:** Generic Android RemoteViews bitmap scaling
- **Evidence:** Widget fails to load image and logcat shows FAILED BINDER TRANSACTION
