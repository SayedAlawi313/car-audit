# API 34+ `mediaPlayback` FGS silent kill
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[API 34+ `mediaPlayback` FGS silent kill]**: - **API 34+ `mediaPlayback` FGS silent kill**: Running `Media3`/`MediaSession` background audio on `targetSdk >= 34` without `FOREGROUND_SERVICE_MEDIA_PLAYBACK` permission and `foregroundServiceType="mediaPlayback"` throws `SecurityException`; declare both in `AndroidManifest.xml`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
