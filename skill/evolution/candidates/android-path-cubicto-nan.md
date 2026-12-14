# Path cubicTo NaN coordinates
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Path NaN]**: Passing NaN/Infinity to Path methods corrupts internal state -> Validate float coordinates before adding to Path
- **Source Context:** Generic Android Path geometry
- **Evidence:** Canvas completely stops rendering other elements after drawing a corrupted Path
