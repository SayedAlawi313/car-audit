# ImageReader maxImages
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ImageReader Limits]**: Acquiring more images than maxImages throws -> Always call Image.close() before acquiring new frames
- **Source Context:** Generic Android Camera2 ImageReader
- **Evidence:** java.lang.IllegalStateException: maxImages (2) has already been acquired
