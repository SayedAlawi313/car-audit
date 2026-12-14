# SpannableStringBuilder setSpan Bounds Clamp
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[SpannableStringBuilder setSpan Bounds Clamp]**: Calling `SpannableStringBuilder.setSpan()` with unvalidated `start`/`end` indices throws `IndexOutOfBoundsException` on shorter localized text; clamp indices to `0..length` and guard `start < end`.
- **Source Context:** Generic Android SpannableStringBuilder localization safety (PR #128)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
