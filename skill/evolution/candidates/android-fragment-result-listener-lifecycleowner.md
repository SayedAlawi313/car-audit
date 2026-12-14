# FragmentResultListener Stale LifecycleOwner
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[FragmentResultListener Stale LifecycleOwner]**: Passing `this` (`Fragment`) instead of `viewLifecycleOwner` to `parentFragmentManager.setFragmentResultListener()` delivers results when the `Fragment` view is destroyed (e.g., on the back stack), causing `NullPointerException` on view bindings -> Pass `viewLifecycleOwner` to `setFragmentResultListener()` whenever the callback updates views, and use `childFragmentManager` for child-to-parent results.
- **Source Context:** Generic Android Fragment Result API lifecycle audit
- **Evidence:** `setFragmentResultListener()` with `Fragment` as `LifecycleOwner` invokes the listener before `onCreateView()` or after `onDestroyView()`, crashing on null `binding`.
