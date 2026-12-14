# Activity requestWindowFeature Timing
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[requestWindowFeature Timing]**: Requesting window features after content is set crashes -> Always call requestWindowFeature before setContentView
- **Source Context:** Generic Android Activity Window
- **Evidence:** android.util.AndroidRuntimeException: requestFeature() must be called before adding content
