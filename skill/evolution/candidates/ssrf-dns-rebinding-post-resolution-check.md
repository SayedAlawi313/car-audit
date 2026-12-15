# Candidate: Validate Resolved IPs at Connection Time Against SSRF

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md

Rule: Validate the resolved destination IP address at socket-connect time (and disable automatic redirects) rather than checking only the initial hostname before DNS lookup, because DNS rebinding or HTTP redirects can bypass pre-flight URL checks and hit internal metadata endpoints.

Source Context: technology software security appsec-and-threat-modeling

Evidence: Observed in webhook and URL-preview services where pre-resolution hostname checks were bypassed via DNS rebinding and 302 redirects to link-local metadata IPs.
