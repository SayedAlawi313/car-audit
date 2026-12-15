# Candidate: Per-Request Headless Browser Spawn Exhausts RAM
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Spawning a new headless browser instance per PDF export request exhausts server RAM under concurrent load; reuse a bounded browser pool with per-page timeouts and recycle workers periodically.
Source Context: Server-side HTML-to-PDF rendering service
Evidence: Each Chromium process consumes ratusan of megabytes; concurrent spawns trigger OOM kills under traffic spikes.
