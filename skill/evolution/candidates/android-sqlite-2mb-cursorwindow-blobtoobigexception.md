# SQLite 2MB `CursorWindow` `BlobTooBigException`
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[SQLite 2MB `CursorWindow` `BlobTooBigException`]**: - **SQLite 2MB `CursorWindow` `BlobTooBigException`**: Storing large Base64 images, JSON blobs, or byte arrays in Room/SQLite exceeds the 2MB `CursorWindow` limit and crashes queries; save large payloads as files on disk and store only the file path/URI in the DB.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
