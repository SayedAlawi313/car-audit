# UsageStatsManager query interval
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[UsageStatsManager query]**: Small intervals return empty aggregated results -> Use INTERVAL_DAILY or larger for reliable historical queries
- **Source Context:** Generic Android UsageStatsManager
- **Evidence:** queryUsageStats returns empty list when requesting the last 5 minutes of data
