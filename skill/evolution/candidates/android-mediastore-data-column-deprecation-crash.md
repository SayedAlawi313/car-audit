# `MediaStore` `DATA` column deprecation crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`MediaStore` `DATA` column deprecation crash]**: - **`MediaStore` `DATA` column deprecation crash**: Reading `MediaColumns.DATA` (`_data`) on API 29+ returns null or unreadable paths under Scoped Storage and throws `FileNotFoundException`; build a `content://` URI with `ContentUris.withAppendedId()` and open via `contentResolver.openInputStream(uri)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
