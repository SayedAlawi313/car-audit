# Candidate: Low-Bitrate Long-Duration Media Ties Up Transcoders
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Accepting audio or video uploads based only on file size without probing duration via `ffprobe` allows low-bitrate files with 100-hour durations to tie up transcoding workers; validate max media duration before queueing.
Source Context: User-uploaded media transcoding queue
Evidence: A 5 MB silent audio file can encode 50+ hours of frames, exhausting worker time limits.
