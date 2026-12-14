# Candidate: URL Fetcher Allows SSRF to Cloud Instance Metadata Service

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Fetching user-supplied URLs (e.g., webhook callbacks or link previews) without blocking link-local (`169.254.0.0/16`) and private RFC1918 IP ranges after DNS resolution allows SSRF attacks against cloud metadata credentials. Resolve DNS first, reject private/loopback IPs, and disable HTTP redirects.
Source Context: Backend webhook tester or URL preview fetcher
Evidence: Redirecting a public URL to `169.254.169.254` exposes IAM role credentials from cloud instance metadata.
