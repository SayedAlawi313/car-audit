# Candidate: DownloadManager External Public Directory Scoped Storage Crash
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Using DownloadManager Request setDestinationInExternalPublicDir on API 29+ without scoped storage compliance throws IllegalArgumentException. Use setDestinationInExternalFilesDir or MediaStore downloads URI instead.
Source Context: Native Android file downloader component
Evidence: IllegalArgumentException thrown on DownloadManager enqueue when setting destination to external public directory on API 29+
