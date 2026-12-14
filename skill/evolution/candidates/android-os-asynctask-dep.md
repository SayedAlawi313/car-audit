# AsyncTask Deprecated
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[AsyncTask Deprecated]**: Leaks memory and crashes on rotation -> Migrate to Kotlin Coroutines or java.util.concurrent
- **Source Context:** Generic Android AsyncTask
- **Evidence:** Compiler warning: AsyncTask is deprecated in API 30
