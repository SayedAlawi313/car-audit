# Candidate: Multipart Upload Content-Type Spoofing Bypass
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Trusting the client-supplied `Content-Type` header or file extension on multipart uploads allows attackers to upload HTML or executables disguised as images; inspect magic bytes on the server and re-encode untrusted media.
Source Context: User-generated media upload pipeline
Evidence: Multipart `Content-Type` headers are trivial to forge in HTTP requests, bypassing extension-only allowlists.
