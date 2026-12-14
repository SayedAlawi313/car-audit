# LruCache sizeOf Returning Zero or Negative
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[LruCache sizeOf Returning Zero or Negative]**: Overriding `LruCache.sizeOf(key, value)` (for example, returning `bitmap.allocationByteCount / 1024` for a small bitmap) such that `sizeOf()` returns `0` or a negative value throws `IllegalStateException` during `trimToSize()` or allows unbounded cache growth -> Ensure `sizeOf()` always returns `>= 1` (e.g., `maxOf(1, byteCount / 1024)`) and remains invariant for a given entry.
- **Source Context:** Generic Android LruCache memory-caching audit
- **Evidence:** `IllegalStateException: LruCache.sizeOf() is reporting inconsistent results!` or unbounded memory growth when `sizeOf()` returns `0`.
