# Foreground Service Data Sync Timeout ANR
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Foreground Service Data Sync Timeout]**: Executing long-running data sync operations inside foreground service without handling WorkManager constraints causes system ANR and OS service kill. -> Delegate long-running data synchronization tasks to WorkManager Worker or Expedited Jobs.
- **Source Context:** Foreground service data sync
- **Evidence:** Runtime exception and validation trace for android-foreground-service-data-sync-timeout
