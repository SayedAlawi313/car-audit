# Candidate: WebSocket Upgrade Missing Origin Check Allows CSWSH
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Accepting WebSocket upgrades without validating the `Origin` header allows malicious third-party sites to open authenticated connections using ambient cookies (CSWSH); enforce an explicit `Origin` allowlist during the HTTP upgrade handshake.
Source Context: Cookie-authenticated WebSocket server
Evidence: Browsers do not enforce Same-Origin Policy on WebSocket connections, leaving servers responsible for `Origin` validation.
