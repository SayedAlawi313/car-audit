# Candidate: Android 14+ Selected Photos and Videos Permission URI Grant Loss

Target: skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Requesting READ_MEDIA_VISUAL_USER_SELECTED on Android 14+ (API 34+) grants temporary access to selected photos/videos that expires when app process stops -> Re-query MediaStore or use the Android Photo Picker with ActivityResultContracts.PickVisualMedia for persistent media access.
Source Context: Generic Android 14 media permission runtime audit
Evidence: Caching raw URI strings under READ_MEDIA_VISUAL_USER_SELECTED fails after process restart
