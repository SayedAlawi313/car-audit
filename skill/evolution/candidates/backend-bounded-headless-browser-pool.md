# Candidate: Bound Headless Browser Instances for Concurrent Exports

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Reuse a bounded pool of headless browser processes for concurrent PDF exports instead of spawning one per request; cap pages, set per-page timeouts, and recycle workers.
Source Context: Server-side PDF export service
Evidence: Concurrent browser processes consume substantial memory and can exhaust a worker's available RAM.
