# SharedPreferences commit() ANR
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[SharedPreferences commit]**: Synchronous commit on UI thread causes ANR -> Use apply() for asynchronous writes
- **Source Context:** Generic Android SharedPreferences audit
- **Evidence:** ANR Input dispatching timed out (Waiting to send non-key event because the touched window has not finished processing certain input events)
