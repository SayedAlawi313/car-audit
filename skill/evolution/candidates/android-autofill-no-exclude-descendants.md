# Android Autofill Hierarchy Traversal Not Disabled by IMPORTANT_FOR_AUTOFILL_NO

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Android Autofill Hierarchy Traversal Not Disabled by IMPORTANT_FOR_AUTOFILL_NO]**: Setting `IMPORTANT_FOR_AUTOFILL_NO` on a container view only excludes the container itself while still allowing the Autofill framework to traverse and scan sensitive child views -> Use `View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS` (`android:importantForAutofill="noExcludeDescendants"`) on the root container or `window.decorView` to exclude the entire subtree.
- **Source Context:** Generic Android Autofill hierarchy exclusion audit
- **Evidence:** `IMPORTANT_FOR_AUTOFILL_NO` still allows Autofill to traverse sensitive child views unless `IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS` is used
