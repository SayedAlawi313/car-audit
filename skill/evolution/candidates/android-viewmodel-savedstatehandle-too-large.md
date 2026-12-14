# SavedStateHandle TransactionTooLarge
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[SavedStateHandle Size]**: Storing large lists in SavedStateHandle crashes on IPC save -> Store only IDs/keys and reload data from DB/Network
- **Source Context:** Generic Android ViewModel state preservation
- **Evidence:** android.os.TransactionTooLargeException during Activity onStop()
