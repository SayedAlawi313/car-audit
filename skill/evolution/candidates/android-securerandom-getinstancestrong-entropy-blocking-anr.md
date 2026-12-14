# `SecureRandom.getInstanceStrong()` Entropy Blocking ANR
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[`SecureRandom.getInstanceStrong()` Entropy Blocking ANR]**: Calling `SecureRandom.getInstanceStrong()` on the main thread can block on `/dev/random` when hardware entropy is depleted -> Use standard `SecureRandom()` (`/dev/urandom`), which is non-blocking and cryptographically secure.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
