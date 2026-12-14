# Candidate: HTTP 301/302 Redirects Downgrade POST to GET

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Returning `301` or `302` on a `POST`, `PUT`, or `DELETE` endpoint causes compliant HTTP clients to rewrite the redirected request to `GET` and drop the payload. Return `307` or `308` when the HTTP method and body must be preserved.
Source Context: Webhook or REST API endpoint behind a trailing-slash or HTTPS redirect
Evidence: Clients following `301`/`302` on `POST` convert the method to `GET`, resulting in silent `405 Method Not Allowed` or missing-body errors.
