# MaterialCardView setStrokeColor StateList
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setStrokeColor StateList]**: Single color loses selected state stroke -> Use a ColorStateList to handle state_checked and default stroke
- **Source Context:** Generic Android MaterialCardView stroke
- **Evidence:** Card border doesn't highlight when card is selected/checked
