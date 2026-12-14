# Implicit Intent Launching Without Catching ActivityNotFoundException

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Wrap implicit `Intent` launches (`startActivity()` or `ActivityResultLauncher.launch()`) in `try/catch (ActivityNotFoundException)` and provide a user-facing fallback.
- **Source Context:** Android implicit `Intent` resolution (`ACTION_VIEW`, `ACTION_SENDTO`, `ACTION_IMAGE_CAPTURE`, all Android API levels).
- **Evidence:** Launching an implicit `Intent` without catching `ActivityNotFoundException` crashes the app on devices or work profiles that lack a matching handler activity.
