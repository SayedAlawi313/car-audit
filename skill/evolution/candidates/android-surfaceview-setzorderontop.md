# SurfaceView setZOrderOnTop Overlap
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setZOrderOnTop Overlap]**: Z-order on top obscures UI overlays -> Disable ZOrderOnTop if dialogs or menus overlay the surface
- **Source Context:** Generic Android SurfaceView rendering
- **Evidence:** SurfaceView renders above DialogFragment ignoring elevation
