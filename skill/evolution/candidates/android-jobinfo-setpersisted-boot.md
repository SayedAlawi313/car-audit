# JobInfo.Builder.setPersisted(true) IllegalArgumentException Without RECEIVE_BOOT_COMPLETED

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[JobInfo.Builder.setPersisted(true) IllegalArgumentException Without RECEIVE_BOOT_COMPLETED]**: Calling `JobInfo.Builder.setPersisted(true)` without declaring `<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />` in `AndroidManifest.xml` (or combining `setPersisted(true)` with `addTriggerContentUri()`) throws `IllegalArgumentException` at runtime -> Declare `RECEIVE_BOOT_COMPLETED` in `AndroidManifest.xml` when using `setPersisted(true)` and never combine it with content URI triggers.
- **Source Context:** Generic Android JobInfo.Builder.setPersisted runtime audit
- **Evidence:** `JobInfo.Builder.setPersisted(true)` without `RECEIVE_BOOT_COMPLETED` or combined with `addTriggerContentUri()` throws `IllegalArgumentException`
