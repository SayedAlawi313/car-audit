# HardwareBuffer Premature Close Native Crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[HardwareBuffer Premature Close Native Crash]**: Calling HardwareBuffer.close() immediately after Bitmap.wrapHardwareBuffer() while the GPU is still rendering -> Retain HardwareBuffer references until canvas drawing or texture pipeline completion to prevent native graphics driver memory crashes.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
