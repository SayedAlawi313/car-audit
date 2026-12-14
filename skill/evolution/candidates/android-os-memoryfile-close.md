# MemoryFile shared memory leak
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[MemoryFile close]**: Missing close() exhausts ashmem descriptors -> Ensure MemoryFile is closed in a finally block
- **Source Context:** Generic Android MemoryFile IPC
- **Evidence:** java.io.IOException: Too many open files during MemoryFile creation
