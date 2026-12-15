# Candidate: Rate Limiter X-Forwarded-For Header Spoofing
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Trusting the leftmost `X-Forwarded-For` IP header directly in rate limiters lets bots bypass quotas by spoofing headers; configure trusted proxy hops and extract the rightmost untrusted client IP.
Source Context: API rate-limiting and bot mitigation middleware
Evidence: Clients can send arbitrary `X-Forwarded-For: 1.2.3.4` headers on every request to rotate rate-limit buckets.
