# CameraX ImageAnalysis Executor Thread Starvation
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[CameraX ImageAnalysis Executor Starvation]**: Executing heavy ML Kit processing on CameraX ImageAnalysis analyzer without dedicated background executor causes preview frame drops. -> Pass a dedicated single-thread Executor via ImageAnalysis.setAnalyzer(executor, analyzer).
- **Source Context:** CameraX ImageAnalysis analyzer
- **Evidence:** Runtime exception and validation trace for android-camerax-analysis-executor
