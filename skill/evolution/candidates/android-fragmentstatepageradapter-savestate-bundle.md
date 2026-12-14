# FragmentStatePagerAdapter saveState Bundle
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[saveState Bundle Limit]**: Too many fragments inflate state bundle size -> Limit offscreen pages or use ViewPager2 with RecyclerView limits
- **Source Context:** Generic Android FragmentStatePagerAdapter state
- **Evidence:** android.os.TransactionTooLargeException during Activity state save
