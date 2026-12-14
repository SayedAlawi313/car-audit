# LruCache Bitmap sizeOf Override
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[LruCache Bitmap sizeOf Override]**: Creating `LruCache<String, Bitmap>` without overriding `sizeOf()` treats `maxSize` as item count instead of KB and triggers `OutOfMemoryError`; override `sizeOf()` to return `bitmap.allocationByteCount / 1024`.
- **Source Context:** Generic Android LruCache memory sizing (PR #130)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
