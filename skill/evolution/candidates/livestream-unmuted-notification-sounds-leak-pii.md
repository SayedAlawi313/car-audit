# Candidate: Livestream Desktop Notifications Leak Private Messages on Air

Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Screen-sharing a primary OS desktop without enabling Do Not Disturb or isolating the capture to a single application window exposes incoming emails, API keys, and private messages to live viewers. Enable Do Not Disturb and capture specific windows.
Source Context: Live developer or creator screen-sharing broadcast
Evidence: Desktop toast notifications pop up over shared windows during live streams, leaking private credentials or DMs into VODs.
