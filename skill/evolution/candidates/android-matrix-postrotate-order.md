# Matrix postRotate Order
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[postRotate Order]**: postRotate applies after translation -> Use preRotate if rotation should be around origin before translation
- **Source Context:** Generic Android Matrix transformations
- **Evidence:** Image rotates around screen center instead of its own center
