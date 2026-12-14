# Compose waterfall insets ignored
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Waterfall Insets]**: Ignoring waterfall insets on curved screens clips UI -> Apply WindowInsets.waterfall to padding if rendering edge-to-edge
- **Source Context:** Generic Android Compose WindowInsets
- **Evidence:** Text is clipped on the curved edges of a waterfall display device
