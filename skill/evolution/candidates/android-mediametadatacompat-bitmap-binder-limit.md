# MediaMetadataCompat Full-Res Bitmap Exceeding Binder Transaction Limit

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Downscale album art `Bitmap`s (or use `METADATA_KEY_ALBUM_ART_URI`) instead of putting full-resolution bitmaps into `MediaMetadataCompat.METADATA_KEY_ALBUM_ART` or `DISPLAY_ICON`.
- **Source Context:** Android `MediaMetadataCompat.Builder.putBitmap()` (all Android API levels).
- **Evidence:** Unscaled artwork bitmaps in `MediaMetadataCompat` can exceed the 1MB Binder transaction limit (`TransactionTooLargeException`) or cause SystemUI out-of-memory crashes.
