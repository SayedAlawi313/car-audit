# MemoryFile shared memory leak
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[MemoryFile close]**: Missing close() exhausts ashmem descriptors -> Ensure MemoryFile is closed in a finally block
- **Source Context:** Generic Android MemoryFile IPC
- **Evidence:** java.io.IOException: Too many open files during MemoryFile creation
