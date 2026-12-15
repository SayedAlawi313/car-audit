# Candidate: Stripping EXIF Before Auto-Orienting Mobile Uploads
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Stripping EXIF metadata before applying orientation transforms during server-side image transcoding rotates mobile portrait uploads sideways; auto-orient pixels first, then strip sensitive EXIF tags.
Source Context: Server-side image thumbnailing pipeline
Evidence: Smartphone cameras store portrait rotation in EXIF `Orientation` rather than pixel order; stripping first loses rotation data.
