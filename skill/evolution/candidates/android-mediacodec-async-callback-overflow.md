# MediaCodec Async Mode Input Buffer Overflow
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[MediaCodec Async Mode Input Buffer Overflow]**: Enqueueing input buffers inside MediaCodec.Callback.onInputBufferAvailable without tracking available output buffers or handling codec error callbacks -> Check codec error state in onError and apply backpressure throttling to prevent hardware codec buffer queue exhaustion and native codec crashes.
- **Source Context:** Generic Android MediaCodec hardware video processing audit
- **Evidence:** Rapid buffer submission in asynchronous mode without buffer pool throttling leads to hardware codec queue exhaustion and MediaCodec.CodecException with ERROR_INSUFFICIENT_RESOURCE.
