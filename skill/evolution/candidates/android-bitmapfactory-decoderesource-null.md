# BitmapFactory decodeResource Null
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[decodeResource Null]**: Invalid resource ID returns null bitmap -> Fallback to placeholder if decodeResource returns null
- **Source Context:** Generic Android BitmapFactory decoding
- **Evidence:** java.lang.NullPointerException: bitmap cannot be null in Canvas.drawBitmap
