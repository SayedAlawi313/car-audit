# View getHitRect Parent Bounds
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[getHitRect Context]**: Returns bounds relative to parent -> Map coordinates to window/screen before hit testing against absolute events
- **Source Context:** Generic Android View Hit Testing
- **Evidence:** Touch delegation fails because HitRect bounds don't match screen coordinates
