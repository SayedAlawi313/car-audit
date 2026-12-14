# MediaRecorder prepare IOException
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[MediaRecorder prepare]**: Invalid file descriptor causes IOException -> Catch IOException and verify FD state before prepare()
- **Source Context:** Generic Android MediaRecorder initialization
- **Evidence:** java.io.IOException: prepare failed.
