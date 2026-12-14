# MediaCodec dequeueOutputBuffer Timeout
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[MediaCodec Timeout]**: Buffer not always immediately available -> Handle INFO_TRY_AGAIN_LATER and do not crash on timeout
- **Source Context:** Generic Android MediaCodec video processing
- **Evidence:** dequeueOutputBuffer returns -1, which is unhandled and causes ArrayIndexOutOfBounds
