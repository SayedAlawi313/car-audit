# ExifInterface saveAttributes on InputStream Throws IOException
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ExifInterface saveAttributes on InputStream Throws IOException]**: Constructing `ExifInterface(inputStream)` and calling `saveAttributes()` throws `IOException` because `InputStream`-backed instances are read-only -> Open a seekable `ParcelFileDescriptor` (`"rw"`) or local `File` path when modifying EXIF tags, and use `ExifInterface(inputStream)` only for read-only metadata extraction.
- **Source Context:** Generic AndroidX ExifInterface metadata-editing audit
- **Evidence:** `IOException: Failed to save attributes` when `ExifInterface.saveAttributes()` is called on an `InputStream`-constructed instance.
