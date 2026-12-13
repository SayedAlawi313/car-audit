# Play Integrity API Failure in Off-Play / Debug Builds Without setCloudProjectNumber

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Play Integrity API Failure in Off-Play / Debug Builds Without setCloudProjectNumber]**: Calling `IntegrityManager.requestIntegrityToken()` without `setCloudProjectNumber(projectNumber)` works for Play-distributed builds linked in Play Console, but fails on sideloaded, off-Play, or debug-package builds -> Supply `.setCloudProjectNumber(cloudProjectNumber)` on `IntegrityTokenRequest.builder()` whenever testing or distributing outside Google Play.
- **Source Context:** Generic Android Play Integrity API runtime audit
- **Evidence:** Calling `requestIntegrityToken()` without `setCloudProjectNumber()` fails on sideloaded, off-Play, and debug builds
