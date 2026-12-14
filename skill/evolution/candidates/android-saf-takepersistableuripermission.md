# ACTION_OPEN_DOCUMENT URI Persisted Without takePersistableUriPermission()

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Call `contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)` immediately after receiving a `content://` URI from `Intent.ACTION_OPEN_DOCUMENT` if the URI will be stored for later use.
- **Source Context:** Android Storage Access Framework (`Intent.ACTION_OPEN_DOCUMENT`, API 19+).
- **Evidence:** Persisting a `content://` URI from `ACTION_OPEN_DOCUMENT` without calling `takePersistableUriPermission()` causes `SecurityException` when accessing the URI after app restart or device reboot.
