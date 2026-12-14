# CameraX ImageAnalysis Executor Thread Starvation
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[CameraX ImageAnalysis Executor Starvation]**: Executing heavy ML Kit processing on CameraX ImageAnalysis analyzer without dedicated background executor causes preview frame drops. -> Pass a dedicated single-thread Executor via ImageAnalysis.setAnalyzer(executor, analyzer).
- **Source Context:** CameraX ImageAnalysis analyzer
- **Evidence:** Runtime exception and validation trace for android-camerax-analysis-executor
