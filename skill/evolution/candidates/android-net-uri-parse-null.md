# Uri.parse Exception Context
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Uri.parse Safety]**: Bad format string parses incorrectly or crashes -> Use Uri.Builder for constructed URLs instead of string concatenation
- **Source Context:** Generic Android Uri Parsing
- **Evidence:** URIs containing spaces in path segments fail to route correctly
