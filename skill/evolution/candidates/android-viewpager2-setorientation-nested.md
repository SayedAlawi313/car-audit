# ViewPager2 setOrientation Nested
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setOrientation Nested]**: Nested ViewPager2s with same orientation conflict -> Implement custom nested scroll behavior or disable one
- **Source Context:** Generic Android ViewPager2 nesting
- **Evidence:** Inner vertical ViewPager2 cannot be scrolled; outer ViewPager2 intercepts touch
