# Candidate: AudioTrack Low Latency Performance Mode Fallback
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Configuring AudioTrack Builder setPerformanceMode to PERFORMANCE_MODE_LOW_LATENCY with non-native sample rates causes silent fallback to PERFORMANCE_MODE_NONE. Query AudioManager PROPERTY_OUTPUT_SAMPLE_RATE first.
Source Context: Native Android audio engine renderer
Evidence: AudioTrack performance mode drops to PERFORMANCE_MODE_NONE when requested sample rate mismatches native hardware rate
