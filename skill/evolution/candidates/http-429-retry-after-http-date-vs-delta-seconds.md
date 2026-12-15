# Candidate: Retry-After Header HTTP-Date vs Delta-Seconds Parsing
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Clients parsing `Retry-After` only as integer seconds fail when servers return an IMF-fixdate HTTP-date string; parse both delta-seconds and HTTP-date formats and clamp to a safe maximum backoff.
Source Context: Distributed API rate-limit retry client
Evidence: RFC 9110 defines `Retry-After` as either `HTTP-date` or `delay-seconds`, causing `NaN` delays when only `parseInt` is used.
