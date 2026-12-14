# DialogFragment dismissAllowingStateLoss
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[dismiss StateLoss]**: Dismissing dialog after activity onSaveInstanceState crashes -> Call dismissAllowingStateLoss() if dismissing asynchronously
- **Source Context:** Generic Android DialogFragment
- **Evidence:** java.lang.IllegalStateException: Can not perform this action after onSaveInstanceState
