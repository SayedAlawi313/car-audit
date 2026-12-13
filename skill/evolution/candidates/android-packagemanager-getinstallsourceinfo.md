# Deprecated getInstallerPackageName Migration to getInstallSourceInfo (API 30+)

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Deprecated getInstallerPackageName Migration to getInstallSourceInfo (API 30+)]**: Calling deprecated `PackageManager.getInstallerPackageName()` on Android 11+ (API 30+) misses initiating/originating installer distinctions -> Gate on `Build.VERSION.SDK_INT >= Build.VERSION_CODES.R` and call `packageManager.getInstallSourceInfo(packageName).installingPackageName`, falling back to `getInstallerPackageName()` on API <= 29.
- **Source Context:** Generic Android PackageManager InstallSourceInfo API 30+ audit
- **Evidence:** Deprecated `getInstallerPackageName()` on API 30+ misses `InstallSourceInfo` initiating/originating installer distinctions
