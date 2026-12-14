# FileProvider `FLAG_GRANT_WRITE_URI_PERMISSION` Overwrite Hijack
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[FileProvider `FLAG_GRANT_WRITE_URI_PERMISSION` Overwrite Hijack]**: Granting `FLAG_GRANT_WRITE_URI_PERMISSION` alongside `ACTION_VIEW` or `ACTION_SEND` lets untrusted external apps overwrite or truncate your shared `FileProvider` files -> Grant only `FLAG_GRANT_READ_URI_PERMISSION` unless two-way editing (`ACTION_EDIT`) is explicitly required.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
