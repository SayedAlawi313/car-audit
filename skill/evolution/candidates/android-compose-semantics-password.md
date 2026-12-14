# Compose Custom PIN Fields Missing semantics { password() }

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Add `Modifier.semantics { password() }` to custom PIN, passcode, or masked credential input Composables so TalkBack does not speak entered digits aloud.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.password()` (all Android API levels).
- **Evidence:** Custom PIN or passcode Composables that mask characters visually without `semantics { password() }` expose entered digits to screen-reader speech output.
