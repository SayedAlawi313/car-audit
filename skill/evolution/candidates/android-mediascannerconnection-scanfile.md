# Media Files Invisible in Gallery Without MediaScannerConnection.scanFile or MediaStore Insert

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Media Files Invisible in Gallery Without MediaScannerConnection.scanFile or MediaStore Insert]**: Writing media files to shared storage via raw `java.io.File` paths leaves them unindexed by `MediaStore` and invisible to Gallery/media apps -> Insert media directly via `ContentResolver.insert(MediaStore...)` (which indexes automatically), or call `MediaScannerConnection.scanFile()` when writing via raw file paths.
- **Source Context:** Generic Android MediaStore / MediaScannerConnection storage audit
- **Evidence:** Media written via raw `File` paths without `MediaScannerConnection.scanFile()` or `ContentResolver.insert(MediaStore...)` remains unindexed and invisible to Gallery apps
