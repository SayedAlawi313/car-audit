# EditText setFilters Overwrites Existing InputFilters
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[EditText setFilters Overwrites Existing InputFilters]**: Assigning `editText.filters = arrayOf(InputFilter.LengthFilter(max))` directly overwrites any existing XML `android:maxLength`, `android:digits`, or custom `InputFilter`s already attached to the `EditText` -> Append to `editText.filters` (`editText.filters += newFilter`) rather than replacing the array.
- **Source Context:** Generic Android EditText InputFilter audit
- **Evidence:** `android:digits` or `AllCaps` filter stops working after `editText.filters = arrayOf(LengthFilter(...))` is executed.
