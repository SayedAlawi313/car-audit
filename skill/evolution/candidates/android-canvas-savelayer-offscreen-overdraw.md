# Canvas saveLayer Offscreen Buffer Allocation in onDraw
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Canvas saveLayer Offscreen Buffer Allocation in onDraw]**: Calling `Canvas.saveLayer()` or `saveLayerAlpha()` inside `View.onDraw()` allocates an offscreen GPU/render-target buffer on every frame, causing severe overdraw and frame drops during animations -> Pass tight `bounds` to `saveLayer(left, top, right, bottom, paint)`, prefer `View.setLayerType(LAYER_TYPE_HARDWARE, null)` during animations, or avoid `saveLayer()` when simple `Canvas.clipRect()` suffices.
- **Source Context:** Generic Android custom View Canvas.saveLayer performance audit
- **Evidence:** GPU profiling shows offscreen render-target thrashing when full-screen `Canvas.saveLayer()` is invoked inside `onDraw()`.
