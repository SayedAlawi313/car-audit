# ImageWriter dequeue format
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ImageWriter Format]**: Dequeued image format must match Surface format -> Verify ImageWriter format configuration matches target Surface
- **Source Context:** Generic Android ImageWriter processing
- **Evidence:** java.lang.IllegalStateException: Image format mismatch
