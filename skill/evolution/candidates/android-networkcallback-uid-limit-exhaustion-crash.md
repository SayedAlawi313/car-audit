# `NetworkCallback` UID limit exhaustion crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`NetworkCallback` UID limit exhaustion crash]**: - **`NetworkCallback` UID limit exhaustion crash**: Calling `registerNetworkCallback()` without symmetric `unregisterNetworkCallback()` leaks callbacks past Android's 100-per-UID limit and throws `TooManyRequestsException`; pair registration symmetrically or share a single app-wide `callbackFlow`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
