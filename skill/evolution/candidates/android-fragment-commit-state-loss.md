# Fragment Commit State Loss Exception
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Fragment Commit State Loss Exception]**: Calling `FragmentTransaction.commit()` after the host Activity's `onSaveInstanceState()` has run throws `IllegalStateException` -> Use `commitAllowingStateLoss()` only for non-critical UI updates (like dismissing a loading dialog after a background task).
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.IllegalStateException: Can not perform this action after onSaveInstanceState
