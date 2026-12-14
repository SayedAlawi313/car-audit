# CameraX ImageAnalysis Blocking
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[ImageAnalysis Blocking]**: Blocking the analyzer thread drops frames completely -> Set STRATEGY_KEEP_ONLY_LATEST and process images quickly or offload
- **Source Context:** Generic Android CameraX ImageAnalysis
- **Evidence:** Camera preview stutters heavily while ImageAnalysis is processing a frame
