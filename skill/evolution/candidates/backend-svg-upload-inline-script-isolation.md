# Candidate: Isolate User-Uploaded SVGs from the Application Origin

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Sanitize user-uploaded SVG content and serve it from an isolated origin or as an attachment; inline SVG scripts served from the application origin can execute with the site's privileges.
Source Context: User-generated SVG upload and preview pipeline
Evidence: SVG content can contain active script handlers that execute when rendered as same-origin document content.
