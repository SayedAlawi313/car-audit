# CameraX PreviewView ImplementationMode.PERFORMANCE Clipping and Transform Glitches

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `PreviewView.ImplementationMode.COMPATIBLE` (`TextureView`) instead of `ImplementationMode.PERFORMANCE` (`SurfaceView`) when applying rounded-corner clipping, animations, or `HorizontalPager` transitions to a CameraX preview.
- **Source Context:** Jetpack CameraX `PreviewView.ImplementationMode` (API 21+).
- **Evidence:** `ImplementationMode.PERFORMANCE` (`SurfaceView`) punches a separate hardware surface hole that does not compose cleanly with rounded-corner clipping, alpha animations, or pager transitions.
