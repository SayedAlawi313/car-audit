# `PendingIntent.FLAG_MUTABLE` `fillIn()` Hijacking
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[`PendingIntent.FLAG_MUTABLE` `fillIn()` Hijacking]**: Passing a `FLAG_MUTABLE` `PendingIntent` with an implicit `Intent` allows external receivers to overwrite action/data via `intent.fillIn()` and execute with your app's privileges -> Use `FLAG_IMMUTABLE`, or bind mutable intents explicitly with `intent.setPackage(context.packageName)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
