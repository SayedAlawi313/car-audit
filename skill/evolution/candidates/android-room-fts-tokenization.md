# Room FTS4 Tokenization
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Room FTS Tokenization]**: Default simple tokenizer ignores special chars -> Use unicode61 tokenizer for FTS tables handling multi-language text
- **Source Context:** Generic Android Room Full Text Search
- **Evidence:** Search query returns zero results for words containing non-ASCII characters
