# Compose BlendMode.Clear Black Artifact Without CompositingStrategy.Offscreen

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose BlendMode.Clear Black Artifact Without CompositingStrategy.Offscreen]**: Using `BlendMode.Clear` or `BlendMode.DstOut` in Compose `Canvas` / `drawWithContent` without `Modifier.graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }` clears pixels all the way to the window buffer, rendering black or corrupting background layers -> Set `compositingStrategy = CompositingStrategy.Offscreen` on the `graphicsLayer` enclosing the blend operation so it composites into an isolated offscreen buffer.
- **Source Context:** Generic Android Jetpack Compose graphicsLayer CompositingStrategy runtime audit
- **Evidence:** `BlendMode.Clear` / `BlendMode.DstOut` without `CompositingStrategy.Offscreen` clears into the window buffer, rendering black artifacts
