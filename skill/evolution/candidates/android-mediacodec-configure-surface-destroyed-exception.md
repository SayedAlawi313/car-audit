# Candidate: MediaCodec Configure Surface Destroyed Exception
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Passing an invalid or destroyed Surface handle to MediaCodec configure throws IllegalArgumentException. Verify Surface isValid before invoking MediaCodec configure for hardware decoding.
Source Context: Native Android hardware video decoder pipeline
Evidence: IllegalArgumentException thrown on MediaCodec configure when passed Surface is destroyed during screen rotation
