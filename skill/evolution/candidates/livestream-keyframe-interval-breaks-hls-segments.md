# Candidate: Livestream Variable Keyframe Interval Breaks HLS Segment Switching

Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Streaming with variable or long keyframe intervals (GOP > 2s) prevents HLS/DASH adaptive bitrate players from switching quality cleanly and adds buffering latency. Lock the encoder keyframe interval to exactly 2 seconds (`keyint = 2 * fps`).
Source Context: Live broadcast encoder (OBS or FFmpeg) feeding an HLS ingest
Evidence: Viewers experience stalls or audio-video desync during ABR quality switches when keyframes are not aligned to segment boundaries.
