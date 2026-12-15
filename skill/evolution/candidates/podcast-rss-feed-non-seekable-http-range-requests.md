# Candidate: Podcast Media Host Rejects HTTP Byte-Range Requests

Target: playbooks/creative-and-media/audio-and-video/podcasts-and-interview-shows.md
Rule: Hosting podcast MP3/M4A files on a server or CDN that omits `Accept-Ranges: bytes` and `206 Partial Content` responses breaks scrubbing and causes Apple Podcasts validation to fail. Serve audio from a range-capable CDN.
Source Context: Self-hosted podcast RSS feed and audio CDN
Evidence: Podcast players fail to seek forward or backward and reject feed submissions when byte-range requests return `200 OK` without `Content-Range`.
