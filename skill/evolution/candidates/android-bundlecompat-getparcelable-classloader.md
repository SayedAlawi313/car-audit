# Android 13+ Type-Safe BundleCompat.getParcelable and ClassLoader

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Android 13+ Type-Safe BundleCompat.getParcelable and ClassLoader]**: Using untyped `Bundle.getParcelable(String)` on API 33+ triggers deprecation/type-safety hazards during unmarshalling, while calling `BundleCompat.getParcelable(bundle, key, T::class.java)` on IPC/custom `Parcelable` bundles without setting `bundle.classLoader` throws `ClassNotFoundException` -> Use `BundleCompat.getParcelable(bundle, key, MyParcelable::class.java)` from `androidx.core.os` and explicitly assign `bundle.classLoader` before unmarshalling custom `Parcelable`s across process boundaries.
- **Source Context:** Generic Android BundleCompat API 33+ runtime audit
- **Evidence:** Untyped `Bundle.getParcelable(String)` is deprecated on API 33+, and `BundleCompat.getParcelable` throws `ClassNotFoundException` on IPC bundles without `bundle.classLoader`
