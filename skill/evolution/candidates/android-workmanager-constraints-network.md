# WorkManager Network Unmetered Constraint Failure
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[WorkManager NetworkConstraint Delay]**: Enqueuing WorkRequest with Constraints.Builder().setRequiredNetworkType(NetworkType.UNMETERED) on metered data networks causes silent background sync stalling indefinitely. -> Provide fallback periodic work requests with relaxed network constraints or clear user notifications.
- **Source Context:** WorkManager network constraints
- **Evidence:** Runtime exception and validation trace for android-workmanager-constraints-network
