# ResourcesCompat getFont Main-Thread Blocking I/O
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ResourcesCompat getFont Main-Thread Blocking I/O]**: Calling synchronous `ResourcesCompat.getFont(context, fontResId)` on the main thread for downloadable fonts or large font families blocks the UI thread on disk or IPC I/O -> Use the asynchronous `ResourcesCompat.getFont(context, fontResId, fontCallback, handler)` overload for downloadable fonts, or pre-load bundled fonts off the main thread.
- **Source Context:** Generic Android ResourcesCompat font-loading audit
- **Evidence:** `StrictMode` disk-read violation or frame drop when synchronous `ResourcesCompat.getFont()` loads downloadable fonts on the main thread.
