# SmsManager sendTextMessage length
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[SmsManager Length]**: Message > 160 chars fails to send -> Use divideMessage() and sendMultipartTextMessage() for long payloads
- **Source Context:** Generic Android SmsManager
- **Evidence:** SMS fails to send silently when character limit is exceeded
