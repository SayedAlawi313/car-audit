# MediaRecorder prepare IOException
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[MediaRecorder prepare]**: Invalid file descriptor causes IOException -> Catch IOException and verify FD state before prepare()
- **Source Context:** Generic Android MediaRecorder initialization
- **Evidence:** java.io.IOException: prepare failed.
