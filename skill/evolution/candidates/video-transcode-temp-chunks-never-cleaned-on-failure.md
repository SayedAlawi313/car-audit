# Candidate: Failed Media Transcode Leaves Disk Full of Chunks
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Leaving partial transcode chunks and input downloads on disk when a media worker crashes fills ephemeral container storage and kills healthy pods; wrap job execution in a `try/finally` workspace cleanup.
Source Context: Asynchronous video transcoding worker
Evidence: Repeatedly failing large video jobs exhaust `/tmp` or pod ephemeral storage, triggering Kubernetes evictions.
