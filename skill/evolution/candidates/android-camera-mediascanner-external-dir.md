# MediaScannerConnection External Files Scan Failure
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[MediaScannerConnection External Files Scan Failure]**: Calling `MediaScannerConnection.scanFile()` on files saved inside `Context.getExternalFilesDir()` on Android 11+ (Scoped Storage) fails to expose them to other apps (like Gallery) -> Use `MediaStore` API directly (`ContentResolver.insert`) to save public photos or videos instead of relying on the media scanner.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** Photos saved to external files dir do not appear in the Google Photos or Gallery app.
