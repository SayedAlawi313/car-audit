# SurfaceView getHolder timing
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[SurfaceView Holder timing]**: Locking canvas before surfaceCreated returns null -> Only draw inside SurfaceHolder.Callback surfaceCreated/surfaceChanged
- **Source Context:** Generic Android SurfaceView drawing
- **Evidence:** java.lang.NullPointerException at SurfaceHolder.lockCanvas() during onCreate
