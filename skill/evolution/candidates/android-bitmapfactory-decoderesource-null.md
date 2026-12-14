# BitmapFactory decodeResource Null
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[decodeResource Null]**: Invalid resource ID returns null bitmap -> Fallback to placeholder if decodeResource returns null
- **Source Context:** Generic Android BitmapFactory decoding
- **Evidence:** java.lang.NullPointerException: bitmap cannot be null in Canvas.drawBitmap
