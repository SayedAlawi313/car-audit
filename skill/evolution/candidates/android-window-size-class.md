# WindowSizeClass Uncalculated Window Metrics
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[WindowSizeClass Uncalculated Metrics]**: Instantiating WindowSizeClass calculation before Activity onCreate layout measurement completion returns zero bounds. -> Compute WindowSizeClass inside Activity.onCreate or Composable calculateWindowSizeClass after window attachment.
- **Source Context:** WindowSizeClass adaptive UI
- **Evidence:** Runtime exception and validation trace for android-window-size-class
