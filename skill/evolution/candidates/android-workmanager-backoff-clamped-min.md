# WorkManager setBackoffCriteria() Silently Clamped to MIN_BACKOFF_MILLIS

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Do not configure WorkManager `setBackoffCriteria()` delays below `WorkRequest.MIN_BACKOFF_MILLIS` (10 seconds) or above `MAX_BACKOFF_MILLIS` (5 hours) expecting sub-10s retries.
- **Source Context:** AndroidX WorkManager `WorkRequest.MIN_BACKOFF_MILLIS` (all Android API levels).
- **Evidence:** Backoff delays below `MIN_BACKOFF_MILLIS` (10,000 ms) are silently clamped to 10 seconds, and delays above `MAX_BACKOFF_MILLIS` are clamped to 5 hours.
