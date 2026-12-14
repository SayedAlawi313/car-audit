# WindowInsetsController EdgeToEdge Conflict
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[WindowInsetsController EdgeToEdge Conflict]**: Manually hiding system bars via WindowInsetsControllerCompat.hide(WindowInsetsCompat.Type.systemBars()) can conflict with Jetpack's enableEdgeToEdge(), causing the bars to briefly flash or remain visible -> Remove enableEdgeToEdge() on screens that enforce strict immersive fullscreen modes.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
