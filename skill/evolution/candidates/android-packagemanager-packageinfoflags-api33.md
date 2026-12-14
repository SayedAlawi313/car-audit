# PackageManager getPackageInfo Deprecated Int Flags on API 33+
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[PackageManager getPackageInfo Deprecated Int Flags on API 33+]**: Calling `packageManager.getPackageInfo(packageName, int)` on Android 13+ (API 33+) uses the deprecated `int` overload, which fails to accept 64-bit `PackageManager.PackageInfoFlags` -> Gate on `Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU` and call `getPackageInfo(packageName, PackageManager.PackageInfoFlags.of(flags.toLong()))`, falling back to the `int` overload only on API 32 and below.
- **Source Context:** Generic Android PackageManager API 33+ compatibility audit
- **Evidence:** Deprecation warnings and truncated 64-bit flags when using `getPackageInfo(String, int)` on API 33+.
