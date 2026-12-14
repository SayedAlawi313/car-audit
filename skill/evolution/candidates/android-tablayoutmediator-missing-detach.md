# TabLayoutMediator Missing detach on DestroyView
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[TabLayoutMediator Missing detach on DestroyView]**: Calling `TabLayoutMediator(tabLayout, viewPager) { ... }.attach()` in a `Fragment` without calling `mediator.detach()` in `onDestroyView()` leaves `ViewPager2` and `TabLayout` observers registered across view recreation -> Store the `TabLayoutMediator` instance and call `detach()` in `onDestroyView()` before nulling view bindings.
- **Source Context:** Generic Android Material TabLayoutMediator lifecycle audit
- **Evidence:** Repeated `attach()` without `detach()` across `Fragment` back-stack transitions registers duplicate `OnPageChangeCallback` and `AdapterDataObserver` listeners.
