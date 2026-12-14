# Play Store `READ_SMS` / `READ_CALL_LOG` Rejection
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Play Store `READ_SMS` / `READ_CALL_LOG` Rejection]**: Declaring `READ_SMS`, `RECEIVE_SMS`, or `READ_CALL_LOG` without being the default SMS/Phone handler triggers Play Store rejection -> Use `SmsRetriever` / SMS User Consent API for OTPs and `CallScreeningService` for caller ID.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
