# GnssStatus.Callback delay
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[GnssStatus Callback]**: First callback takes time -> Don't block UI waiting for satellite fix, show a scanning indicator
- **Source Context:** Generic Android GnssStatus
- **Evidence:** App freezes on launch waiting for synchronous GPS satellite acquisition
