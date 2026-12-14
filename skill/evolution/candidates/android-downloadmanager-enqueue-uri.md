# DownloadManager Uri Schema
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[DownloadManager URI]**: Only HTTP/HTTPS schemas are supported -> Reject data:// or file:// URIs before enqueueing
- **Source Context:** Generic Android DownloadManager
- **Evidence:** java.lang.IllegalArgumentException: Can only download HTTP/HTTPS URIs
