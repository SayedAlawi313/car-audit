# Native Heap Pointer Tagging Compatibility
- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[Native Heap Pointer Tagging Compatibility]**: On Android 11+ (API 30+), top-byte pointer tagging is enabled by default for native heap allocations. Passing tagged pointers to legacy native libraries that check the top byte (expecting 0x00) causes crashes (SIGSEGV) -> Set ndroid:allowNativeHeapPointerTagging="false" in the <application> manifest tag when linking legacy unpatched C and C++ libraries until they mask pointers properly.
- **Source Context:** Generic Android JNI and NDK runtime audit
- **Evidence:** A/libc: Fatal signal 11 (SIGSEGV), code 1 (SEGV_MAPERR), fault addr 0xb400... due to tagged top byte in ARM64 ABI on Android 11.
