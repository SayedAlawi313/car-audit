# PiP `RemoteAction` intent collision
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[PiP `RemoteAction` intent collision]**: - **PiP `RemoteAction` intent collision**: Reusing `requestCode = 0` across `PictureInPictureParams` `RemoteAction` `PendingIntent`s overwrites earlier actions so buttons trigger the wrong command; assign unique `requestCode`s with `FLAG_IMMUTABLE`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
