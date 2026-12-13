# Compose Overflowing Child Content Not Clipped Without Modifier.clipToBounds()

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Overflowing Child Content Not Clipped Without Modifier.clipToBounds()]**: Compose layouts do not clip overflowing child drawing or translated/animated elements to their parent bounds by default, causing visual bleed outside containers -> Apply `Modifier.clipToBounds()` for rectangular bounds clipping (or `Modifier.graphicsLayer { clip = true; shape = ... }` when combining clipping with `alpha`, `scale`, or `shadowElevation`).
- **Source Context:** Generic Android Jetpack Compose Modifier.clipToBounds() audit
- **Evidence:** Compose containers do not clip overflowing or translated child drawing by default without `Modifier.clipToBounds()` or `graphicsLayer { clip = true }`
