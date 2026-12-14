# TypedArray recycle Leak
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[recycle Leak]**: Failing to recycle TypedArray leaks memory -> Always call recycle() in a finally block after obtainStyledAttributes
- **Source Context:** Generic Android TypedArray attribute parsing
- **Evidence:** Memory analyzer flags TypedArray instances leaking across view inflations
