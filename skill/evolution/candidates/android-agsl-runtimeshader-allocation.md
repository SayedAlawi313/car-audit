# AGSL RuntimeShader Per-Frame Allocation
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AGSL RuntimeShader Per-Frame Allocation]**: Allocating `RuntimeShader` or `ShaderBrush` inside Compose `drawWithContent`/`Canvas` triggers per-frame shader recompilation jank and crashes below API 33; `remember` the `RuntimeShader`, update only uniforms, and gate on `TIRAMISU`.
- **Source Context:** Generic Android AGSL RuntimeShader performance (PR #124)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
