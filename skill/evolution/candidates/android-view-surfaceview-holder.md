# SurfaceView getHolder timing
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[SurfaceView Holder timing]**: Locking canvas before surfaceCreated returns null -> Only draw inside SurfaceHolder.Callback surfaceCreated/surfaceChanged
- **Source Context:** Generic Android SurfaceView drawing
- **Evidence:** java.lang.NullPointerException at SurfaceHolder.lockCanvas() during onCreate
