# SmsRetriever 5-Minute Timeout and Unexported Receiver
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[SmsRetriever 5-Minute Timeout and Unexported Receiver]**: Starting `SmsRetrieverClient.startSmsRetriever()` with an unexported `BroadcastReceiver` on Android 13+ (API 33+) without `RECEIVER_EXPORTED` and `SEND_PERMISSION` (`com.google.android.gms.auth.api.phone.permission.SEND`) blocks Play Services from delivering `SMS_RETRIEVED_ACTION`, and failing to handle `CommonStatusCodes.TIMEOUT` after 5 minutes leaves OTP flows stuck -> Register the receiver with `RECEIVER_EXPORTED` and `SEND_PERMISSION`, and handle `TIMEOUT` with a manual OTP fallback.
- **Source Context:** Generic Android SMS Retriever API audit
- **Evidence:** `SMS_RETRIEVED_ACTION` broadcast is never delivered on API 33+ when registered with `RECEIVER_NOT_EXPORTED`, or OTP UI hangs after 5-minute `TIMEOUT`.
