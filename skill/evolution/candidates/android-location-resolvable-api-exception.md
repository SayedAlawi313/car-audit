# LocationManager ResolvableApiException Unhandled
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[LocationManager ResolvableApiException Unhandled]**: Requesting high-accuracy location updates fails silently if the user's location settings are turned off and the app doesn't catch ResolvableApiException -> Catch ResolvableApiException and call startResolutionForResult() to prompt the user to enable GPS.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
