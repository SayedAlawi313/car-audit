# Candidate: FFmpeg Process Pipe Buffer Buffer Overflow Deadlock
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Executing child FFmpeg transcoding processes without consuming stdout and stderr streams concurrently blocks the OS pipe buffer and hangs the process. Drain process stdout and stderr asynchronously via worker streams.
Source Context: Server-side media transcoding worker service
Evidence: FFmpeg child process hangs indefinitely on large video files when stderr pipe buffer fills up
