# Candidate: VisualVoicemailService Cell Service Subscription Exception
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Calling TelephonyManager methods inside VisualVoicemailService onCellServiceConnected without READ_PHONE_STATE permission on multi-SIM devices throws SecurityException. Validate active subscription ID and permissions first.
Source Context: Native Android telephony visual voicemail service
Evidence: SecurityException thrown on TelephonyManager access inside VisualVoicemailService on multi-SIM device configurations
