# View onMeasure setMeasuredDimension
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setMeasuredDimension]**: Overriding onMeasure requires calling setMeasuredDimension -> Call it with resolved sizes or super.onMeasure throws
- **Source Context:** Generic Android Custom View Measurement
- **Evidence:** java.lang.IllegalStateException: onMeasure() did not set the measured dimension by calling setMeasuredDimension()
