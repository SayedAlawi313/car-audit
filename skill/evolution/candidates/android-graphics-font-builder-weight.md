# Font.Builder setWeight limits
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Font.Builder setWeight]**: Weight must be between 1 and 1000 -> Clamp weight values to prevent exception during font construction
- **Source Context:** Generic Android FontBuilder
- **Evidence:** java.lang.IllegalArgumentException: weight value must be [1, 1000]
