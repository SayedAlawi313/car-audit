# ExoPlayer Behind Live Window Exception
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ExoPlayer Behind Live Window Exception]**: Pausing a live HLS/DASH stream for too long causes ExoPlayer to throw `BehindLiveWindowException` when resumed -> Catch this error in `Player.Listener.onPlayerError` and automatically seek to the default position `player.seekToDefaultPosition()` and call `prepare()` again.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** ExoPlaybackException: com.google.android.exoplayer2.source.BehindLiveWindowException
