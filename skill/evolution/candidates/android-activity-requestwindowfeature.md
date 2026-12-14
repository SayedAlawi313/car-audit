# Activity requestWindowFeature Timing
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[requestWindowFeature Timing]**: Requesting window features after content is set crashes -> Always call requestWindowFeature before setContentView
- **Source Context:** Generic Android Activity Window
- **Evidence:** android.util.AndroidRuntimeException: requestFeature() must be called before adding content
