# ConnectivityManager getActiveNetworkInfo
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[getActiveNetworkInfo Deprecated]**: Returns stale legacy info -> Migrate to getNetworkCapabilities(getActiveNetwork())
- **Source Context:** Generic Android ConnectivityManager network state
- **Evidence:** Compiler warning: getActiveNetworkInfo is deprecated in API 29
