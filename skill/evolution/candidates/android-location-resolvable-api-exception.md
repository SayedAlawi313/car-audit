# LocationManager ResolvableApiException Unhandled
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[LocationManager ResolvableApiException Unhandled]**: Requesting high-accuracy location updates fails silently if the user's location settings are turned off and the app doesn't catch `ResolvableApiException` -> Catch `ResolvableApiException` and call `startResolutionForResult()` to prompt the user to enable GPS.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** Location callback never fires, and logcat shows `ResolvableApiException` but no system prompt appears.
