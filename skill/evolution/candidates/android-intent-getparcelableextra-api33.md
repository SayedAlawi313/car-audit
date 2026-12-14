# Intent getParcelableExtra Deprecated Untyped Overload
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Intent getParcelableExtra Deprecated Untyped Overload]**: Calling `intent.getParcelableExtra(String)` on Android 13+ (API 33+) uses the deprecated untyped overload, which can throw `BadParcelableException` or fail type-safety checks -> Use `IntentCompat.getParcelableExtra(intent, key, MyParcelable::class.java)` (or `Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU` with `getParcelableExtra(key, Class)`).
- **Source Context:** Generic Android Intent Parcelable deserialization audit
- **Evidence:** Deprecation warnings and unsafe type casts on API 33+ when using `intent.getParcelableExtra(key)` without `Class<T>`.
