# Intent putExtra TransactionTooLarge
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Intent Parcel Limit]**: Intents > 1MB crash the app with TransactionTooLargeException -> Pass large data via Room DB, files, or singletons
- **Source Context:** Generic Android Intent IPC Payload
- **Evidence:** android.os.TransactionTooLargeException when starting Activity with high-res Bitmap extra
