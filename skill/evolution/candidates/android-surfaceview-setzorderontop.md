# SurfaceView setZOrderOnTop Overlap
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setZOrderOnTop Overlap]**: Z-order on top obscures UI overlays -> Disable ZOrderOnTop if dialogs or menus overlay the surface
- **Source Context:** Generic Android SurfaceView rendering
- **Evidence:** SurfaceView renders above DialogFragment ignoring elevation
