# MediaStore IS_PENDING
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[MediaStore Pending]**: File is invisible to other apps if IS_PENDING remains 1 -> Update IS_PENDING to 0 after file write is complete
- **Source Context:** Generic Android MediaStore writing
- **Evidence:** Newly created photo cannot be seen in the system Gallery app
