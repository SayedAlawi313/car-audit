# ContentResolver ParcelFileDescriptor Stream Leak
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[ContentResolver ParcelFileDescriptor Leak]**: Opening ParcelFileDescriptor streams from ContentResolver.openFileDescriptor() without closing streams in finally blocks causes file descriptor exhaustion. -> Wrap ParcelFileDescriptor streams in use { } extension blocks for automatic closure.
- **Source Context:** ContentResolver file descriptor management
- **Evidence:** Runtime exception and validation trace for android-content-resolver-parcel-file-descriptor-leak
