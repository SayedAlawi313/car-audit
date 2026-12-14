# TrafficStats Untagged Sockets Under StrictMode
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[TrafficStats Untagged Sockets Under StrictMode]**: Opening raw `Socket` or `HttpURLConnection` connections without calling `TrafficStats.setThreadStatsTag(tag)` triggers `StrictMode.VmPolicy` `UntaggedSocketViolation` on Android 9+ (API 28+) and prevents per-feature network attribution -> Call `TrafficStats.setThreadStatsTag()` before socket creation (and `clearThreadStatsTag()` in `finally`) on worker threads.
- **Source Context:** Generic Android TrafficStats network-profiling audit
- **Evidence:** `StrictMode$VmPolicy: Untagged socket detected` logged when `TrafficStats.setThreadStatsTag()` is omitted.
