# CameraX ImageCapture OnImageCapturedCallback Buffer Deadlock on Unclosed ImageProxy

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[CameraX ImageCapture OnImageCapturedCallback Buffer Deadlock on Unclosed ImageProxy]**: Processing an in-memory `ImageProxy` inside `ImageCapture.OnImageCapturedCallback.onCaptureSuccess(image)` without calling `image.close()` in a `finally` block exhausts the camera buffer pool, causing subsequent `takePicture()` calls to hang and freezing the preview -> Always read/decode the `ImageProxy` buffers inside `try { ... } finally { image.close() }` and never access `image` after `close()`.
- **Source Context:** Generic Android CameraX ImageCapture runtime audit
- **Evidence:** Unclosed `ImageProxy` in `ImageCapture.OnImageCapturedCallback.onCaptureSuccess()` exhausts the buffer pool, hanging subsequent `takePicture()` calls
