# Candidate: Livestream Auto Keyframe Interval ABR Buffering
Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Leaving encoder keyframe interval on auto or above 4 seconds breaks adaptive bitrate (ABR) segment alignment and causes viewer buffering; lock keyframes to a fixed 2-second interval.
Source Context: Live broadcast RTMP ingest configuration
Evidence: Ingest servers require deterministic 2-second IDR keyframes to slice clean HLS/DASH segments without playback stalls.
