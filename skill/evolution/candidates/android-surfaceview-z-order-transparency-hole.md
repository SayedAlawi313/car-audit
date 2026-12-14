# `SurfaceView` Z-order transparency hole
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`SurfaceView` Z-order transparency hole]**: - **`SurfaceView` Z-order transparency hole**: Embedding `SurfaceView` (default in Media3 `PlayerView`) punches a transparent hole through Compose/View overlays; use `surface_type="texture_view"` for UI overlays or `setZOrderMediaOverlay(true)` for stacked surfaces.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
