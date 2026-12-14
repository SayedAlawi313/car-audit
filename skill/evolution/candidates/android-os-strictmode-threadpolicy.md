# StrictMode ThreadPolicy Network
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[NetworkOnMainThreadException]**: Synchronous socket read crashes -> Offload DNS lookups and socket writes to background dispatcher
- **Source Context:** Generic Android StrictMode Network Policy
- **Evidence:** android.os.NetworkOnMainThreadException during SDK initialization
