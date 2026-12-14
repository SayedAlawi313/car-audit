# JNI Local Reference Table Overflow During Bitmap Processing
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[JNI Local Reference Table Overflow During Bitmap Processing]**: Using NewLocalRef without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android NewLocalRef runtime audit
- **Evidence:** Processing large image arrays in native C++ loops without explicit DeleteLocalRef exhausts 512 local reference table capacity.
