# View getHitRect Parent Bounds
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getHitRect Context]**: Returns bounds relative to parent -> Map coordinates to window/screen before hit testing against absolute events
- **Source Context:** Generic Android View Hit Testing
- **Evidence:** Touch delegation fails because HitRect bounds don't match screen coordinates
