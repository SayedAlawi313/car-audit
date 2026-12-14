# FileProvider Path Traversal Exception
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[FileProvider Path Traversal Exception]**: Calling `FileProvider.getUriForFile()` with a `File` path that is not explicitly declared in `filepaths.xml` throws an `IllegalArgumentException` -> Ensure the requested file path perfectly resolves within `<files-path>`, `<cache-path>`, or `<external-path>` declarations.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.IllegalArgumentException: Failed to find configured root that contains /data/data/...
