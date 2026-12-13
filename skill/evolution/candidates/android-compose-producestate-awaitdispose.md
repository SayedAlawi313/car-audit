# Compose produceState Listener Leak Without awaitDispose

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose produceState Listener Leak Without awaitDispose]**: Registering a callback-based or non-suspending listener inside `produceState` without calling `awaitDispose { ... }` causes the producer coroutine to exit immediately or leak the registered listener when the composable leaves the composition -> Suspend the `produceState` block with `awaitDispose { /* unregister listener */ }` so the subscription stays active until disposal and cleans up deterministically.
- **Source Context:** Generic Android Jetpack Compose produceState runtime audit
- **Evidence:** Registering a listener in `produceState` without `awaitDispose` causes immediate coroutine completion or listener leaks upon composition disposal
