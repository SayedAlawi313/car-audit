# AudioRecord minBufferSize
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[AudioRecord Buffer]**: Initializing with buffer smaller than minBufferSize fails -> Use AudioRecord.getMinBufferSize() to define minimum size
- **Source Context:** Generic Android AudioRecord initialization
- **Evidence:** java.lang.IllegalArgumentException: Invalid audio buffer size
