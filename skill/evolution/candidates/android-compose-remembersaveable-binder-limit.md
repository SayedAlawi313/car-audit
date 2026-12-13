# Compose rememberSaveable TransactionTooLargeException on Large State

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose rememberSaveable TransactionTooLargeException on Large State]**: Storing large lists, bitmaps, or heavy `Parcelable` payloads in `rememberSaveable` writes them into the Android `Bundle`, which shares the 1 MB Binder IPC transaction limit and crashes with `TransactionTooLargeException` on configuration change or backgrounding -> Store only lightweight identifiers (e.g., database IDs) or minimal transient UI state in `rememberSaveable` with a custom `Saver`, and keep heavy domain data in a `ViewModel` or local repository.
- **Source Context:** Generic Android Jetpack Compose rememberSaveable runtime audit
- **Evidence:** Saving large payloads in `rememberSaveable` exceeds the 1 MB Binder transaction limit on `onSaveInstanceState`, throwing `TransactionTooLargeException`
