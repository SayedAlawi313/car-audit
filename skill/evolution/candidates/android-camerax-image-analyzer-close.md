# CameraX ImageAnalyzer Dropped Frames
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[CameraX ImageAnalyzer Dropped Frames]**: Failing to call `image.close()` inside the `ImageAnalysis.Analyzer.analyze()` callback starves the image pipeline, causing CameraX to silently stop delivering new frames -> Ensure `imageProxy.close()` is called in a `finally` block or using `use {}` in Kotlin.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** Camera preview continues, but the `analyze()` method is never invoked after the first frame.
