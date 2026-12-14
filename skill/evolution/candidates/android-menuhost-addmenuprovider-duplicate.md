# MenuHost addMenuProvider Duplicate Menu Items
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[MenuHost addMenuProvider Duplicate Menu Items]**: Calling `requireActivity().addMenuProvider(provider)` without passing `viewLifecycleOwner` and `Lifecycle.State.RESUMED` duplicates toolbar menu items every time the `Fragment` returns from the back stack -> Always pass `viewLifecycleOwner` and `Lifecycle.State.RESUMED` to `MenuHost.addMenuProvider(provider, viewLifecycleOwner, Lifecycle.State.RESUMED)`.
- **Source Context:** Generic Android Jetpack MenuHost / MenuProvider lifecycle audit
- **Evidence:** Toolbar displays duplicate action icons after navigating back to a `Fragment` when `addMenuProvider(provider)` is called without `viewLifecycleOwner`.
