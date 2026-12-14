# MediaPlayer setDataSource IllegalState
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[MediaPlayer IllegalState]**: setDataSource requires IDLE state -> Call reset() before calling setDataSource on a reused MediaPlayer
- **Source Context:** Generic Android MediaPlayer lifecycle
- **Evidence:** java.lang.IllegalStateException at android.media.MediaPlayer.setDataSource
