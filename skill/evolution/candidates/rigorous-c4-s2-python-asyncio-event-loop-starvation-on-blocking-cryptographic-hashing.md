# Candidate: Python Asyncio Event Loop Starvation on Blocking Cryptographic Hashing

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Executing CPU-bound cryptographic operations (`bcrypt` / `argon2`) directly inside the main asyncio event loop blocks all concurrent coroutines -> Offload CPU-bound tasks to `run_in_executor`.
Source Context: Python asynchronous backend service concurrency audit
Evidence: HTTP request latency spikes and event loop block warnings under concurrent password hashing.
