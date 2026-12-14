# Main Thread Storage I/O Stutter
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Main Thread Storage I/O Stutter]**: - **Main Thread Storage I/O Stutter**: Querying `File.length()` or `File.exists()` on MediaStore URIs prior to `Dispatchers.IO` context switches blocks the UI thread -> Enforce `Dispatchers.IO` on all file existence and metadata queries.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
