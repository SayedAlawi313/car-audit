# Resources getIdentifier Performance
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[getIdentifier Performance]**: String lookups are extremely slow -> Cache IDs or use reflection (R.id.class.getField) if dynamic lookups are needed
- **Source Context:** Generic Android Resources lookup
- **Evidence:** Significant layout inflation lag due to repeated getIdentifier calls in adapter
