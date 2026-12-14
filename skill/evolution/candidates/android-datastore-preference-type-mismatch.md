# DataStore Preference Typecast ClassCastException
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[DataStore Preference Type Mismatch]**: Reading DataStore preferences with mismatched key types (e.g. accessing string key as int preference) throws ClassCastException at runtime. -> Define strongly typed Preferences.Key constants using standard DataStore preference builder methods.
- **Source Context:** Jetpack DataStore preferences
- **Evidence:** Runtime exception and validation trace for android-datastore-preference-type-mismatch
