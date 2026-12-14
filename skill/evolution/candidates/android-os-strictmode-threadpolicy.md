# StrictMode ThreadPolicy Network
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[NetworkOnMainThreadException]**: Synchronous socket read crashes -> Offload DNS lookups and socket writes to background dispatcher
- **Source Context:** Generic Android StrictMode Network Policy
- **Evidence:** android.os.NetworkOnMainThreadException during SDK initialization
