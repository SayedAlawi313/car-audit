# FragmentTransaction.commit() IllegalStateException After onSaveInstanceState

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[FragmentTransaction.commit() IllegalStateException After onSaveInstanceState]**: Committing a `FragmentTransaction` from an async callback (network, coroutine, listener) after the host `Activity` has executed `onSaveInstanceState()` throws `IllegalStateException: Can not perform this action after onSaveInstanceState` -> Guard fragment transactions with `Lifecycle.State.STARTED` / `repeatOnLifecycle`, or use `commitAllowingStateLoss()` only when dropping the post-save UI transition is acceptable.
- **Source Context:** Generic Android FragmentTransaction lifecycle audit
- **Evidence:** Calling `FragmentTransaction.commit()` after `onSaveInstanceState()` throws `IllegalStateException: Can not perform this action after onSaveInstanceState`
