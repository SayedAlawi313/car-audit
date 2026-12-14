# SpeechRecognizer Main-Thread and Service Leak
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[SpeechRecognizer Main-Thread and Service Leak]**: Calling `SpeechRecognizer.createSpeechRecognizer()` from a background thread throws `RuntimeException`, and omitting `SpeechRecognizer.destroy()` on teardown leaks the bound `RecognitionService` connection -> Check `SpeechRecognizer.isRecognitionAvailable(context)` first, invoke `createSpeechRecognizer()` and `startListening()` on the main thread, and call `destroy()` in `onDestroy()`.
- **Source Context:** Generic Android SpeechRecognizer lifecycle runtime audit
- **Evidence:** `RuntimeException: SpeechRecognizer should be used only from the application's main thread` when created off the main looper, or `ServiceConnectionLeaked` on activity finish.
