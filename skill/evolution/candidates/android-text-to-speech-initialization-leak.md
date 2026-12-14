# TextToSpeech Engine Shutdown Leak
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[TextToSpeech Engine Shutdown Leak]**: Instantiating TextToSpeech engine without calling tts.shutdown() in Activity onDestroy causes native TTS service connection leaks. -> Call TextToSpeech.stop() and TextToSpeech.shutdown() inside lifecycle onDestroy.
- **Source Context:** TextToSpeech engine lifecycle
- **Evidence:** Runtime exception and validation trace for android-text-to-speech-initialization-leak
