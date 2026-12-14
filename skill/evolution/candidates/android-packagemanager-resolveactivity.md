# PackageManager resolveActivity Null
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[resolveActivity Null]**: Returns null if no app handles intent -> Validate intent resolution before calling startActivity to avoid ActivityNotFoundException
- **Source Context:** Generic Android PackageManager intent resolution
- **Evidence:** android.content.ActivityNotFoundException: No Activity found to handle Intent
