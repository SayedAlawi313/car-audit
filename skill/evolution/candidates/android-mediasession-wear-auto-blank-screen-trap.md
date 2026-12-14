# MediaSession Wear/Auto Blank Screen Trap
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[MediaSession Wear/Auto Blank Screen Trap]**: - **MediaSession Wear/Auto Blank Screen Trap**: Initializing `MediaSession` without `PlaybackStateCompat.ACTION_PLAY_PAUSE` or `MediaMetadata` duration/title/artwork causes Android Auto, Wear OS, and car stereos to show blank or unresponsive controls -> Populate `METADATA_KEY_DURATION`, `METADATA_KEY_TITLE`, artwork, and explicit play/pause actions.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
