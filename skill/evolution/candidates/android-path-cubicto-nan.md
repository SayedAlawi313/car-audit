# Path cubicTo NaN coordinates
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Path NaN]**: Passing NaN/Infinity to Path methods corrupts internal state -> Validate float coordinates before adding to Path
- **Source Context:** Generic Android Path geometry
- **Evidence:** Canvas completely stops rendering other elements after drawing a corrupted Path
