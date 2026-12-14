# Bitmap.recycle While Still Referenced by View or Canvas
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Bitmap.recycle While Still Referenced by View or Canvas]**: Calling `Bitmap.recycle()` explicitly while an `ImageView`, `Canvas`, or `LruCache` still holds a reference throws `RuntimeException: Canvas: trying to use a recycled bitmap` -> Rely on GC on API 26+ (where pixel memory lives in native heap freed by `NativeAllocationRegistry`), or only call `recycle()` after detaching the `Bitmap` from all views and caches.
- **Source Context:** Generic Android Bitmap memory-management audit
- **Evidence:** `RuntimeException: Canvas: trying to use a recycled bitmap` thrown during `ImageView.onDraw()` after premature `Bitmap.recycle()`.
