# NDK AAudio/Oboe Device Switch Disconnect
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[NDK AAudio/Oboe Device Switch Disconnect]**: Switching headphones/Bluetooth disconnects the active `AAudio`/`Oboe` stream and leaves audio silent; implement `AudioStreamErrorCallback::onErrorAfterClose` to close and reopen the stream on `ErrorDisconnected`.
- **Source Context:** Generic Android NDK low-latency audio (PR #102)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
