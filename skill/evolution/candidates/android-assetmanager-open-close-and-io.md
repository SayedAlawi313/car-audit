# AssetManager.open Missing Close and Main-Thread Read
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AssetManager.open Missing Close and Main-Thread Read]**: Calling `context.assets.open(fileName)` on the main thread for large JSON/config assets blocks UI rendering, and omitting `.use {}` / `close()` leaks the `AssetInputStream` -> Read assets on a background I/O dispatcher and always wrap `assets.open()` in `.use { ... }`.
- **Source Context:** Generic Android AssetManager input-output audit
- **Evidence:** `StrictMode` `LeakedClosableViolation` or main-thread frame drop when reading large bundled assets via `AssetManager.open()`.
