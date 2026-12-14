# Play In-App Review Quota No-Op
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Play In-App Review Quota No-Op]**: Calling `ReviewManager.launchReviewFlow()` on a direct 'Rate Us' CTA or gating UI on submission fails silently when Play Store quota is exhausted; trigger only after positive milestones and never gate UI/rewards on it.
- **Source Context:** Generic Android Play In-App Review flow (PR #134)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
