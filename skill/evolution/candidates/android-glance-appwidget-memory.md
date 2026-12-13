# Glance AppWidget Bitmap Memory Limit Exceeded
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Glance AppWidget Bitmap Memory Limit]**: Rendering large remote bitmaps in GlanceAppWidget without downsampling exceeds RemoteViews memory limits and triggers TransactionTooLargeException. -> Downsample bitmaps to fit Glance WindowMetrics before passing to ImageProvider.
- **Source Context:** Jetpack Glance app widget memory
- **Evidence:** Runtime exception and validation trace for android-glance-appwidget-memory
