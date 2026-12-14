# HardwareBuffer Premature Close Native Crash
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[HardwareBuffer Premature Close Native Crash]**: Calling HardwareBuffer.close() immediately after Bitmap.wrapHardwareBuffer() while the GPU is still rendering -> Retain HardwareBuffer references until canvas drawing or texture pipeline completion to prevent native graphics driver memory crashes.
- **Source Context:** Generic Android HardwareBuffer zero-copy graphics rendering audit
- **Evidence:** Closing a HardwareBuffer before GPU draw submission completes triggers SIGSEGV or invalid memory address crashes in libgui/libEGL.
