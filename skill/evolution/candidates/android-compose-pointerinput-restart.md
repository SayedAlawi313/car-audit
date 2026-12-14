# Compose pointerInput Restart
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[pointerInput Restart]**: pointerInput without proper keys doesn't detect new gesture parameters -> Pass gesture config variables as keys to pointerInput
- **Source Context:** Generic Android Compose Gestures
- **Evidence:** Gesture recognizer uses outdated configuration after screen state update
