# Candidate: Remote Podcast Recording Without Local Double-Ender Backup

Target: playbooks/creative-and-media/audio-and-video/podcasts-and-interview-shows.md
Rule: Recording remote interviews solely from the video-call mix bakes network jitter, packet loss, and sample-rate drift into the master track. Record each participant locally (double-ender) and clap-sync at the start.
Source Context: Remote multi-host podcast interview recording
Evidence: A single VoIP drop-out ruins an entire interview segment when no local backup track exists.
