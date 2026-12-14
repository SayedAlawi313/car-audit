# Media3 Renderers Factory Fallback
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Media Playback]**: Customizing `DefaultRenderersFactory` with strict extension renderer requirements -> Causes playback failure when hardware decoders are unavailable; configure `EXTENSION_RENDERER_MODE_ON` gracefully.
- **Source Context:** Generic Media3 player decoder architecture audit
- **Evidence:** Enforces software decoder fallbacks when hardware codecs fail to initialize for high-resolution video streams.
