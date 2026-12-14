# AsyncTask executeOnExecutor Serial Block
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[AsyncTask Block]**: Default execute() runs serially, blocking all other tasks -> Use executeOnExecutor(THREAD_POOL_EXECUTOR) or migrate to Coroutines
- **Source Context:** Generic Android AsyncTask execution
- **Evidence:** Network request waits indefinitely because a previous AsyncTask is still parsing XML
