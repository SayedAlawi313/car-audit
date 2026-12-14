# File.createTempFile Orphaned Cache Files
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[File.createTempFile Orphaned Cache Files]**: Creating temporary files with `File.createTempFile(prefix, suffix, context.cacheDir)` without deleting them in `finally` (or using `deleteOnExit()`, which rarely runs when Android kills processes) accumulates orphaned files in `cacheDir` -> Delete temporary files explicitly in a `finally` block once processing completes, and avoid `File.createTempFile()` without specifying `context.cacheDir`.
- **Source Context:** Generic Android temporary-file cleanup audit
- **Evidence:** `cacheDir` grows unbounded across failed uploads or exports when `tempFile.delete()` is not in `finally`.
