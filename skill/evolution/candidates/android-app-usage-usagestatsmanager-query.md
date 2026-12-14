# UsageStatsManager query interval
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[UsageStatsManager query]**: Small intervals return empty aggregated results -> Use INTERVAL_DAILY or larger for reliable historical queries
- **Source Context:** Generic Android UsageStatsManager
- **Evidence:** queryUsageStats returns empty list when requesting the last 5 minutes of data
