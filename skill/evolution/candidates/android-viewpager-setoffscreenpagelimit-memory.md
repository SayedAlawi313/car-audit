# ViewPager setOffscreenPageLimit Memory
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setOffscreenPageLimit Memory]**: High limit retains too many views -> Keep limit low (e.g. 1) and optimize Fragment lifecycle instead
- **Source Context:** Generic Android ViewPager memory management
- **Evidence:** OutOfMemoryError when swiping rapidly through image-heavy ViewPager
