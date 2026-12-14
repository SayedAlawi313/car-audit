# LevelListDrawable addLevel Overlap
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[addLevel Overlap]**: Overlapping level ranges cause unpredictable rendering -> Ensure strictly non-overlapping min/max ranges
- **Source Context:** Generic Android LevelListDrawable bounds
- **Evidence:** Wrong drawable is shown when level falls in an overlapping range
