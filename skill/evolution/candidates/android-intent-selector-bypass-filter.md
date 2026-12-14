# Intent `selector` Bypass Filter
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Intent `selector` Bypass Filter]**: Validating only `intent.action` and `intent.data` misses malicious payloads hidden in `intent.selector` -> Reject or sanitize `intent.selector` identically to the root `Intent` before processing.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
