# Candidate: FFMPEG Hang on Corrupt Video
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Wrap external media processing calls with a hard timeout and SIGKILL. Corrupt files can cause infinite hangs.
Source Context: Video transcoding pipeline
Evidence: Process queue halted when ffmpeg hung indefinitely on a truncated MP4.
