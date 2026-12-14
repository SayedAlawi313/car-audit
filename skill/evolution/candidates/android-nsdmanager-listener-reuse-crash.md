# NsdManager RegistrationListener and DiscoveryListener Instance Reuse Crash

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Instantiate a fresh `NsdManager.RegistrationListener` or `NsdManager.DiscoveryListener` for each `registerService()` or `discoverServices()` call instead of reusing a singleton or field instance.
- **Source Context:** Android `NsdManager` service registration and discovery (API 16+).
- **Evidence:** Reusing the same `RegistrationListener` or `DiscoveryListener` instance across multiple sessions throws `IllegalArgumentException: listener already in use`.
