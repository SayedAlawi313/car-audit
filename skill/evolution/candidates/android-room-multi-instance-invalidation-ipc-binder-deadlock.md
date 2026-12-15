# Candidate: Room Multi-Instance Invalidation IPC Binder Transaction Deadlock

Target: skill/playbooks/technology/software/mobile/offline-first-and-sync.md
Rule: Enabling Room enableMultiInstanceInvalidation during high-frequency cross-process batch writes overflows Binder IPC transaction buffers and deadlocks on background invalidation callbacks. Scope bulk writes in small chunked transactions or use single-process database management with ContentProvider IPC.
Source Context: Multi-process mobile app using shared SQLite database with Room invalidation
Evidence: ANR thread stack trace showing main thread blocked on MultiInstanceInvalidationService Binder transaction while background worker executes continuous bulk DB inserts.
