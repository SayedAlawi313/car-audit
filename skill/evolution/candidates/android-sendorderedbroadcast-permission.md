# sendOrderedBroadcast Receiver Permission
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[sendOrderedBroadcast Receiver Permission]**: Sending sensitive data via `sendOrderedBroadcast()` without `receiverPermission` lets malicious receivers intercept, abort, or alter the result; pass a signature-level `receiverPermission` or use in-process `SharedFlow`.
- **Source Context:** Generic Android Broadcast IPC security (PR #117)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
