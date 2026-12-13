# DownloadManager ACTION_DOWNLOAD_COMPLETE Without Checking COLUMN_STATUS

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Query `DownloadManager.COLUMN_STATUS` and verify it equals `DownloadManager.STATUS_SUCCESSFUL` in `ACTION_DOWNLOAD_COMPLETE` receivers before opening or processing the downloaded file.
- **Source Context:** Android `DownloadManager` (API 9+).
- **Evidence:** `ACTION_DOWNLOAD_COMPLETE` broadcasts for failed and cancelled downloads as well as successful ones; reading the file without checking `COLUMN_STATUS` causes `FileNotFoundException` or corrupt-file processing.
