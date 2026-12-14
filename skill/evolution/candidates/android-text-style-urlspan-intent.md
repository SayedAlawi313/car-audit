# URLSpan ActivityNotFoundException
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[URLSpan Intents]**: Clicking unhandled protocol throws exception -> Subclass URLSpan to catch ActivityNotFoundException or sanitize links
- **Source Context:** Generic Android URLSpan clicks
- **Evidence:** android.content.ActivityNotFoundException: No Activity found to handle Intent { act=android.intent.action.VIEW dat=customproto://link }
