# Candidate: Shared IP Bot Rate Limiting
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Use distinct rate limit buckets for authenticated users versus IP addresses to avoid blocking NAT pools.
Source Context: Public API rate limiter
Evidence: A university campus was blocked because all students shared a single egress IP.
