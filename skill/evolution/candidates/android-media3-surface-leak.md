# Media3 ExoPlayer SurfaceHolder Release Leak
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[ExoPlayer SurfaceHolder Release Leak]**: Attaching PlayerView to SurfaceHolder without explicitly clearing player reference on surfaceDestroyed causes persistent window and renderer leaks. -> Call player.clearVideoSurfaceView() inside SurfaceHolder.Callback.surfaceDestroyed.
- **Source Context:** Media3 ExoPlayer lifecycle
- **Evidence:** Runtime exception and validation trace for android-media3-surface-leak
