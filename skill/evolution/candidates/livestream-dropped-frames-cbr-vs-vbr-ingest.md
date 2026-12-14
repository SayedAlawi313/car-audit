# Candidate: Livestream Using VBR Instead of CBR Causes Ingest Stutters

Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Streaming to RTMP ingest servers with Variable Bitrate (VBR) causes sudden bitrate spikes during high-motion scenes that exceed upload bandwidth and drop frames. Enforce Constant Bitrate (CBR) with a 2-second buffer size.
Source Context: Live video broadcast encoder configuration
Evidence: Static talking-head scenes stream smoothly under VBR, then immediately drop frames when screen-sharing video or fast motion starts.
