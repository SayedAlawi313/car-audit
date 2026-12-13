# CameraX ImageAnalysis Pipeline Stall on Unclosed ImageProxy

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[CameraX ImageAnalysis Pipeline Stall on Unclosed ImageProxy]**: Implementing `ImageAnalysis.Analyzer.analyze(imageProxy)` without guaranteeing `imageProxy.close()` in a `finally` block (or closing `imageProxy.image` directly instead of the `ImageProxy` wrapper) exhausts the internal CameraX buffer pool after a few frames, stalling the `ImageAnalysis` pipeline and freezing the camera preview (especially under `STRATEGY_KEEP_ONLY_LATEST` or `STRATEGY_BLOCK_PRODUCER`) -> Always wrap `ImageAnalysis.Analyzer` processing in a `try { ... } finally { imageProxy.close() }` block and never close the underlying `Media.Image` directly.
- **Source Context:** Generic Android CameraX ImageAnalysis runtime audit
- **Evidence:** Omitting `imageProxy.close()` in `ImageAnalysis.Analyzer.analyze()` or closing `imageProxy.image` directly exhausts the `ImageAnalysis` buffer queue, halting frame delivery and freezing preview
