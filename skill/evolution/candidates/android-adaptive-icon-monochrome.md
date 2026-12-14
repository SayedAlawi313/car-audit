# Adaptive Icon Monochrome Layer
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Adaptive Icon Monochrome Layer]**: Omitting the `<monochrome>` layer in `mipmap-anydpi-v26/ic_launcher.xml` prevents Android 13+ themed icons from adapting to wallpaper palettes; add a single-color `<monochrome>` vector layer.
- **Source Context:** Generic Android 13+ themed adaptive icons (PR #133)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
