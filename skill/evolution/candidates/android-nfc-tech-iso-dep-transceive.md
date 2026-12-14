# IsoDep transceive max length
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[IsoDep transceive]**: Sending APDUs larger than getMaxTransceiveLength() fails -> Segment data and use APDU chaining
- **Source Context:** Generic Android NFC IsoDep
- **Evidence:** java.io.IOException: Transceive length exceeds supported maximum
