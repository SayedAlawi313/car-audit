# AsyncTask executeOnExecutor Serial Block
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[AsyncTask Block]**: Default execute() runs serially, blocking all other tasks -> Use executeOnExecutor(THREAD_POOL_EXECUTOR) or migrate to Coroutines
- **Source Context:** Generic Android AsyncTask execution
- **Evidence:** Network request waits indefinitely because a previous AsyncTask is still parsing XML
