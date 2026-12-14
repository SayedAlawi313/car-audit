# ImageReader.acquireLatestImage() Returning null on Spurious Callbacks

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always null-check the result of `ImageReader.acquireLatestImage()` (and `acquireNextImage()`) and close the returned `Image` in a `finally` block (or `.use {}`).
- **Source Context:** Android `android.media.ImageReader` (`OnImageAvailableListener`, API 19+).
- **Evidence:** `acquireLatestImage()` can return `null` when no new image is available; dereferencing without a null check throws `NullPointerException`, and failing to `close()` the acquired `Image` stalls the buffer queue.
