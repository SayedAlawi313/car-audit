# TextInputEditText getText Editable
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[getText Editable]**: Returns Editable which mutates -> Call toString() immediately if you need an immutable snapshot of the text
- **Source Context:** Generic Android TextInputEditText value retrieval
- **Evidence:** String comparison fails because Editable content was modified after retrieval
