# AssetManager open FileNotFoundException
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[open FileNotFoundException]**: Missing asset file throws exception -> Catch FileNotFoundException during asset reads
- **Source Context:** Generic Android AssetManager I/O
- **Evidence:** java.io.FileNotFoundException: fonts/custom_font.ttf
