# LiveData postValue loss
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[postValue Loss]**: Rapid postValue calls drop intermediate states -> Use SingleLiveEvent/Channels for events, or switch to main dispatcher and use setValue
- **Source Context:** Generic Android LiveData
- **Evidence:** UI misses 3 out of 5 rapid progress updates sent from a background thread
