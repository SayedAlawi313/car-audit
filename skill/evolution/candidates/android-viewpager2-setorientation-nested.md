# ViewPager2 setOrientation Nested
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setOrientation Nested]**: Nested ViewPager2s with same orientation conflict -> Implement custom nested scroll behavior or disable one
- **Source Context:** Generic Android ViewPager2 nesting
- **Evidence:** Inner vertical ViewPager2 cannot be scrolled; outer ViewPager2 intercepts touch
