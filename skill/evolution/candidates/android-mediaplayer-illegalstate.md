# MediaPlayer setDataSource IllegalState
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[MediaPlayer IllegalState]**: setDataSource requires IDLE state -> Call reset() before calling setDataSource on a reused MediaPlayer
- **Source Context:** Generic Android MediaPlayer lifecycle
- **Evidence:** java.lang.IllegalStateException at android.media.MediaPlayer.setDataSource
