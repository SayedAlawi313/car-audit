# Bundle getSerializable Deprecated Untyped Overload
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Bundle getSerializable Deprecated Untyped Overload]**: Calling `bundle.getSerializable(String)` on Android 13+ (API 33+) uses the deprecated untyped overload without type-checked deserialization -> Use `BundleCompat.getSerializable(bundle, key, MySerializable::class.java)` (or `getSerializable(key, Class)` on API 33+), and prefer `Parcelable` over `Serializable` for IPC performance.
- **Source Context:** Generic Android Bundle Serializable deserialization audit
- **Evidence:** Deprecation warnings and `ClassCastException` risks on API 33+ when using untyped `bundle.getSerializable(key)`.
