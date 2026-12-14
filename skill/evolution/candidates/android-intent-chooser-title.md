# Intent Chooser Title Ignored
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Intent Chooser Title]**: Title parameter is ignored on Android 10+ -> Pass EXTRA_TITLE as a string extra on the intent itself
- **Source Context:** Generic Android Intent Chooser
- **Evidence:** Intent chooser dialog shows default system title instead of the requested title
