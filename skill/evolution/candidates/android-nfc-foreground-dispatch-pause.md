# NfcAdapter foreground dispatch
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[NFC Foreground Dispatch]**: Leaving dispatch active in background crashes -> Call disableForegroundDispatch in Activity.onPause()
- **Source Context:** Generic Android NfcAdapter
- **Evidence:** java.lang.IllegalStateException: Foreground dispatch can only be enabled when your activity is resumed
