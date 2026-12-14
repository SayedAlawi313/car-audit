# Base64 encode NO_WRAP
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Base64 Newlines]**: Default encode adds newlines -> Use Base64.NO_WRAP when embedding in JSON or HTTP headers
- **Source Context:** Generic Android Base64 encoding
- **Evidence:** HTTP 400 Bad Request due to invalid characters in Authorization header
