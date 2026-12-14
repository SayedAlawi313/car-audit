# PagerAdapter instantiateItem Return
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[instantiateItem Return]**: Must return the created object -> Ensure instantiateItem returns the inflated View or Fragment, not null
- **Source Context:** Generic Android PagerAdapter instantiation
- **Evidence:** java.lang.IllegalStateException: PagerAdapter changed the adapter's contents without calling PagerAdapter#notifyDataSetChanged!
