# Candidate: Retry-After HTTP-Date vs Delta-Seconds Parsing

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Parse `Retry-After` as either delta-seconds or HTTP-date, not just an integer; cap the resulting delay so valid 429 responses do not become `NaN` or cause unbounded waits.
Source Context: HTTP API client handling rate limits
Evidence: RFC 9110 permits `Retry-After` as `HTTP-date` or `delay-seconds`; integer-only parsing fails on date values.
