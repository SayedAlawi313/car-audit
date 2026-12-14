# KMP Main Dispatcher `runBlocking` deadlock
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[KMP Main Dispatcher `runBlocking` deadlock]**: - **KMP Main Dispatcher `runBlocking` deadlock**: Calling `runBlocking` on the Main/UI thread while waiting for a shared KMP coroutine that dispatches to `Dispatchers.Main` causes an unrecoverable ANR/freeze; expose `suspend` functions or `Flow`s and collect asynchronously.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
