# MaterialButton setIcon Padding
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setIcon Padding]**: Icon without text is off-center -> Set iconPadding to 0 and ensure button has square dimensions for icon-only
- **Source Context:** Generic Android MaterialButton styling
- **Evidence:** Icon in MaterialButton is shifted to the left when text is empty
