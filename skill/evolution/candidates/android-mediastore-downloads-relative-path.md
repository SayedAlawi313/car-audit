# MediaStore Downloads RELATIVE_PATH
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[RELATIVE_PATH Compatibility]**: MediaStore.Downloads.RELATIVE_PATH requires API 29+ -> Use standard File I/O paths on API <= 28
- **Source Context:** Generic Android MediaStore Downloads
- **Evidence:** java.lang.NoSuchFieldError: RELATIVE_PATH on Android 9 devices
