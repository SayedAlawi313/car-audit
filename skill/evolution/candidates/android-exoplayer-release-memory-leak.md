# ExoPlayer release() Memory Leak
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[ExoPlayer Leak]**: Leaving Player attached to PlayerView leaks Activity -> Call player.release() and playerView.setPlayer(null) in onDestroy
- **Source Context:** Generic Android Media3 ExoPlayer lifecycle
- **Evidence:** LeakCanary shows MainActivity leaked via com.google.android.exoplayer2.SimpleExoPlayer
