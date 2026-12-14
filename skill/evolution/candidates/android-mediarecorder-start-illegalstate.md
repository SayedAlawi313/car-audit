# MediaRecorder Start IllegalStateException
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[MediaRecorder Start IllegalStateException]**: Calling `MediaRecorder.start()` without successfully completing `prepare()` or handling a microphone preemption throws an `IllegalStateException` -> Wrap `prepare()` and `start()` in try-catch blocks and handle `IllegalStateException` by releasing and recreating the MediaRecorder.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.IllegalStateException at android.media.MediaRecorder.start()
