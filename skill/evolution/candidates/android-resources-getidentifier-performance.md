# Resources getIdentifier Performance
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getIdentifier Performance]**: String lookups are extremely slow -> Cache IDs or use reflection (R.id.class.getField) if dynamic lookups are needed
- **Source Context:** Generic Android Resources lookup
- **Evidence:** Significant layout inflation lag due to repeated getIdentifier calls in adapter
