# SmsRetrieverClient Signature Hash and 140-Byte Limit
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[SmsRetrieverClient Signature Hash and 140-Byte Limit]**: Sending OTP SMS messages without the exact 11-char app signature hash or exceeding 140 bytes causes `SmsRetrieverClient` to silently drop `SMS_RETRIEVED_ACTION`; compute the keystore hash with `AppSignatureHelper` and enforce 140 bytes.
- **Source Context:** Generic Android SMS Retriever OTP verification (PR #135)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
