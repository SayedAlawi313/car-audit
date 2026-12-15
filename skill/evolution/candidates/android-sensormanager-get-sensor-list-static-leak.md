# Candidate: SensorManager GetSensorList Static Cache Memory Leak
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Caching SensorManager getSensorList results in static fields retains system service context across multi-user switching. Obtain fresh Sensor references via context getSystemService on demand.
Source Context: Native Android hardware sensor manager
Evidence: Stale Sensor instance retained across Android multi-user context switching causing invalid sensor listener registration
