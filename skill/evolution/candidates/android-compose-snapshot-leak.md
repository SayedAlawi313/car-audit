# Compose Snapshot Global Write Observer Memory Leak
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Snapshot Global Write Observer Leak]**: Registering global Snapshot.registerGlobalSnapshotWriteObserver or custom SnapshotStateList observers without unregistering them in DisposableEffect onDispose causes permanent memory retention of Composable and ViewModel references. -> Always store the Observer handle and invoke dispose() inside DisposableEffect onDispose or ViewModel onCleared callbacks.
- **Source Context:** Jetpack Compose runtime snapshot state observation and memory management
- **Evidence:** Persistent memory growth and LeakCanary retain reports on screen rotation
