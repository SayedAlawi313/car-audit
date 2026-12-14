# `ViewPager2` `FragmentStateAdapter` memory leak
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[`ViewPager2` `FragmentStateAdapter` memory leak]**: - **`ViewPager2` `FragmentStateAdapter` memory leak**: Attaching a `FragmentStateAdapter` to `ViewPager2` inside a host `Fragment` without clearing `viewPager.adapter = null` in `onDestroyView()` leaks child fragments and view hierarchies; always clear `adapter = null` in `onDestroyView()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
