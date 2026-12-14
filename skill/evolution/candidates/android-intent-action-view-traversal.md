# Intent ACTION_VIEW FileUriExposed
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[FileUriExposedException]**: Passing file:// URI to external app crashes -> Use FileProvider to generate content:// URIs for ACTION_VIEW
- **Source Context:** Generic Android Intent IPC URI
- **Evidence:** android.os.FileUriExposedException: file:///storage/emulated/0/Download/test.pdf exposed beyond app through Intent.getData()
