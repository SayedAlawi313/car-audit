# Candidate: NFC Reader Mode NDEF Skip Flag for ISO-DEP Transceive
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Registering NfcAdapter enableReaderMode for custom ISO-DEP smartcards without FLAG_READER_SKIP_NDEF_CHECK allows system NDEF parser to interrupt active APDU exchanges. Include FLAG_READER_SKIP_NDEF_CHECK in reader mode flags bitmask.
Source Context: Native Android NFC smartcard transceiver module
Evidence: Tag transceiver throws TagLostException during APDU exchange due to concurrent system NDEF discovery service execution
