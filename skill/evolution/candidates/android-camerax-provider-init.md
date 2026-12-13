# CameraX ProcessCameraProvider Initialization Main-Thread Deadlock
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[CameraX ProcessCameraProvider Main-Thread Blocking Deadlock]**: Calling `ProcessCameraProvider.getInstance(context).get()` synchronously on the main thread during app startup or Activity onCreate causes blocking binder deadlocks with CameraServer process -> Always initialize CameraX asynchronously via `ListenableFuture.addListener` on an Executor rather than blocking on `.get()`.
- **Source Context:** Android CameraX hardware interop and lifecycle provider initialization audit
- **Evidence:** Application ANR or main-thread deadlock when calling blocking `.get()` on `ProcessCameraProvider.getInstance()`.
