# Paint setAntiAlias Performance
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setAntiAlias Performance]**: Anti-aliasing large paths drops frames -> Disable anti-aliasing for complex, fast-moving custom views
- **Source Context:** Generic Android Paint configuration
- **Evidence:** Systrace shows excessive GPU time in drawPath with anti-aliasing enabled
