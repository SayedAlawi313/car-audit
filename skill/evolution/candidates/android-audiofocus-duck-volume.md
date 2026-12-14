# AudioFocus LOSS_TRANSIENT_CAN_DUCK
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[AudioFocus Duck]**: System does not lower volume automatically for all apps -> Manually set volume lower when receiving LOSS_TRANSIENT_CAN_DUCK
- **Source Context:** Generic Android AudioManager AudioFocus
- **Evidence:** App volume stays loud during navigation prompts
