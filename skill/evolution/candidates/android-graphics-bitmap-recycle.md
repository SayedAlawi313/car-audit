# Bitmap recycle Crash
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[Bitmap Recycle Crash]**: Drawing a recycled bitmap crashes the Canvas -> Ensure bitmap.isRecycled() is checked or let GC handle native allocation (API 26+)
- **Source Context:** Generic Android Bitmap Lifecycle
- **Evidence:** java.lang.RuntimeException: Canvas: trying to use a recycled bitmap
