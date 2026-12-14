# RenderEffect blur radius zero
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[RenderEffect Blur]**: Passing 0 or negative radius to createBlurEffect throws -> Clamp blur radius to > 0 before applying
- **Source Context:** Generic Android RenderEffect API 31
- **Evidence:** java.lang.IllegalArgumentException: blur radius must be > 0
