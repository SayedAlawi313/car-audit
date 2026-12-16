# Candidate: javascript: URI Execution
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Sanitize all user-provided URLs to strictly allow only `http://` or `https://` schemes, preventing `javascript:` URI execution in href attributes.
Source Context: User profile website link
Evidence: Clicking a user's website link silently stole the session cookie because the URL was set to `javascript:fetch(...)`.
