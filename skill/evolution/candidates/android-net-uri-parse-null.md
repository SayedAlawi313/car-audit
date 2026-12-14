# Uri.parse Exception Context
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Uri.parse Safety]**: Bad format string parses incorrectly or crashes -> Use Uri.Builder for constructed URLs instead of string concatenation
- **Source Context:** Generic Android Uri Parsing
- **Evidence:** URIs containing spaces in path segments fail to route correctly
