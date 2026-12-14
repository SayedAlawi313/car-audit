# Room FTS4 Tokenization
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Room FTS Tokenization]**: Default simple tokenizer ignores special chars -> Use unicode61 tokenizer for FTS tables handling multi-language text
- **Source Context:** Generic Android Room Full Text Search
- **Evidence:** Search query returns zero results for words containing non-ASCII characters
