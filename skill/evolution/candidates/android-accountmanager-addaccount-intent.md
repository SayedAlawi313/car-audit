# AccountManager addAccount Intent
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[addAccount Intent Fallback]**: Result bundle may contain an Intent instead of account -> Check for KEY_INTENT and launch it to complete auth
- **Source Context:** Generic Android AccountManager
- **Evidence:** Account addition fails silently because the required UI intent was ignored
