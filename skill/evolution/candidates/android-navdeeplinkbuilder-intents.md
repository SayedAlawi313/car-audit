# NavDeepLinkBuilder Pending Intents
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Navigation Intents]**: Constructing notifications using NavDeepLinkBuilder without explicitly setting the component name -> May allow malicious apps to intercept the broadcast on older APIs; always use setComponentName when targeting specific activities.
- **Source Context:** Generic Android Navigation deep link audit
- **Evidence:** Enforces explicit intent resolution, preventing intent interception vulnerabilities in notification deep links.
