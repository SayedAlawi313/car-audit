# ToneGenerator release leak
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[ToneGenerator Leak]**: Failing to release ToneGenerator consumes system audio resources -> Always call release() when tone is finished
- **Source Context:** Generic Android ToneGenerator audio
- **Evidence:** AudioTrack fails to initialize (AudioFlinger could not create track) due to resource exhaustion
