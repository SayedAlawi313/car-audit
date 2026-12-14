# Intent.createChooser() Losing FLAG_GRANT_READ_URI_PERMISSION on EXTRA_STREAM

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Set `Intent.FLAG_GRANT_READ_URI_PERMISSION` on the inner target `Intent` (and attach `ClipData.newUri` when needed) before passing it to `Intent.createChooser()` for `FileProvider` `content://` URIs.
- **Source Context:** Android `Intent.createChooser()` with `EXTRA_STREAM` (API 21+).
- **Evidence:** Sharing a `FileProvider` `content://` URI via `Intent.ACTION_SEND` + `Intent.createChooser()` without `FLAG_GRANT_READ_URI_PERMISSION` on the inner `Intent` causes `SecurityException` in the receiving app.
