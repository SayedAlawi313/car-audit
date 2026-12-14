# PagerAdapter instantiateItem Return
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[instantiateItem Return]**: Must return the created object -> Ensure instantiateItem returns the inflated View or Fragment, not null
- **Source Context:** Generic Android PagerAdapter instantiation
- **Evidence:** java.lang.IllegalStateException: PagerAdapter changed the adapter's contents without calling PagerAdapter#notifyDataSetChanged!
