# Compose pointerInput Restart
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[pointerInput Restart]**: pointerInput without proper keys doesn't detect new gesture parameters -> Pass gesture config variables as keys to pointerInput
- **Source Context:** Generic Android Compose Gestures
- **Evidence:** Gesture recognizer uses outdated configuration after screen state update
