# Canvas save restore underflow
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Canvas restore]**: Calling restore() more times than save() crashes -> Ensure save/restore calls are perfectly balanced in try-finally
- **Source Context:** Generic Android Canvas drawing
- **Evidence:** java.lang.IllegalStateException: Underflow in restore - more restores than saves
