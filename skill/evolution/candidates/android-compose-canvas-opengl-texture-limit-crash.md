# Compose `Canvas` OpenGL texture limit crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `Canvas` OpenGL texture limit crash]**: - **Compose `Canvas` OpenGL texture limit crash**: Drawing onto a Compose `Canvas`/`drawBehind` larger than the GPU max texture size (`4096x4096` / `8192x8192`) throws `IllegalArgumentException` or crashes OpenGL; tile/chunk drawing to the visible viewport with `clipRect`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
