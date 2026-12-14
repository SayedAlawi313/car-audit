# ReviewManager Quota-Throttled No-Op Flow
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ReviewManager Quota-Throttled No-Op Flow]**: Assuming `ReviewManager.launchReviewFlow()` always displays a rating dialog or indicates whether the user submitted a review leads to broken UX when Play Store quota throttling silently completes the `Task` as a no-op -> Never gate rewards, navigation, or "already reviewed" flags on `launchReviewFlow()` completion, and avoid prompting on every session.
- **Source Context:** Generic Android Play In-App Review API audit
- **Evidence:** `launchReviewFlow()` returns `Task<Void>` success even when Play Store suppresses the dialog due to per-user quota limits.
