# CameraX Unbind Recording Corruption
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[CameraX Unbind]**: Unbinding VideoCapture while recording creates corrupted MP4s -> Stop recording explicitly and await completion before unbindAll()
- **Source Context:** Generic Android CameraX VideoCapture
- **Evidence:** Output MP4 file is unplayable because moov atom was not written on sudden unbind
