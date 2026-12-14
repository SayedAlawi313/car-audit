# Intent Chooser PendingIntent Mutability Flag Missing
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[PendingIntent Mutability Flag Missing API 31]**: Creating PendingIntents for Intent filters and Choosers without FLAG_IMMUTABLE or FLAG_MUTABLE on Android 12+ throws IllegalArgumentException. -> Explicitly specify PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_MUTABLE on all PendingIntent instances.
- **Source Context:** PendingIntent mutability security
- **Evidence:** Runtime exception and validation trace for android-intent-chooser-pending-intent-mutability
