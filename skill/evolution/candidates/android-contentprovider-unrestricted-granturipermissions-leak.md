# ContentProvider Unrestricted `grantUriPermissions` Leak
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[ContentProvider Unrestricted `grantUriPermissions` Leak]**: Declaring `android:grantUriPermissions="true"` without `<grant-uri-permission>` or `<path-permission>` lets any caller with one granted URI traverse and read unintended provider paths -> Set `android:grantUriPermissions="false"` and whitelist only safe paths with `<grant-uri-permission android:pathPrefix="..." />`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
