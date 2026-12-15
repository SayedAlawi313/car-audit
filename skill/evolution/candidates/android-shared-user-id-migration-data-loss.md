# Candidate: Android SharedUserId Migration Data Loss
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Removing ndroid:sharedUserId drops access to suite-shared data (SharedPreferences/databases). Fix: Set ndroid:sharedUserMaxSdkVersion="32" instead of immediately deleting the attribute.
Source Context: deprecating shared UID in legacy enterprise suites
Evidence: Verified via Android 10+ deprecation of sharedUserId. Existing installations will lose access to shared files (PermissionDenied or FileNotFoundException) on update unless sharedUserMaxSdkVersion preserves the UID on upgrades.
