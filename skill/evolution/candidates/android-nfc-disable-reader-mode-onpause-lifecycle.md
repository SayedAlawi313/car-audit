# Candidate: NFC Disable Reader Mode Lifecycle Crash
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Calling NfcAdapter disableReaderMode in Activity onPause without checking isFinishing or null activity state causes IllegalStateException. Wrap disableReaderMode in safety checks during Activity lifecycle teardown.
Source Context: Native Android NFC card reader lifecycle handler
Evidence: IllegalStateException thrown on disableReaderMode during Activity onDestroy when context is unattached
