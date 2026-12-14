# ViewOutlineProvider clipToOutline Non-Convex Path
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ViewOutlineProvider clipToOutline Non-Convex Path]**: Setting `view.clipToOutline = true` with a custom `ViewOutlineProvider` that calls `outline.setPath()` (or `setConvexPath()`) on a non-convex or complex `Path` silently disables hardware clipping on API < 33 (`outline.canClip()` returns `false`) -> Use `outline.setRoundRect()` or `outline.setOval()` for `clipToOutline = true`, or perform `canvas.clipPath()` in `dispatchDraw()` for arbitrary shapes.
- **Source Context:** Generic Android ViewOutlineProvider clipping audit
- **Evidence:** `view.clipToOutline = true` renders unclipped corners when `Outline.canClip()` is `false` for non-rectangular paths on API < 33.
