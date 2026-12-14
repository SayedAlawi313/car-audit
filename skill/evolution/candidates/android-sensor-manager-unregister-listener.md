# SensorManager UnregisterListener Battery Drain
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[SensorManager UnregisterListener Missing]**: Registering SensorEventListener with SensorManager.registerListener() in onResume without unregistering in onPause causes continuous hardware polling and severe battery drain. -> Call sensorManager.unregisterListener(listener) in Activity.onPause.
- **Source Context:** SensorManager hardware listeners
- **Evidence:** Runtime exception and validation trace for android-sensor-manager-unregister-listener
