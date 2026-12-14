# SecureRandom Predictability Legacy
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[SecureRandom Predictability Legacy]**: Using `SecureRandom` on outdated APIs without `/dev/urandom` seeding could yield predictable entropy -> Avoid legacy `Crypto` provider and use standard `java.security.SecureRandom` without explicitly setting the provider on modern Android.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** SonarQube reports Predictable pseudorandom number generator for SecureRandom("SHA1PRNG", "Crypto")
