# CameraX ImageAnalysis Blocking
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ImageAnalysis Blocking]**: Blocking the analyzer thread drops frames completely -> Set STRATEGY_KEEP_ONLY_LATEST and process images quickly or offload
- **Source Context:** Generic Android CameraX ImageAnalysis
- **Evidence:** Camera preview stutters heavily while ImageAnalysis is processing a frame
