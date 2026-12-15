# Candidate: WebSocket Token in Query String Leaks to Access Logs
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Passing bearer tokens in the WebSocket handshake URL query string (`?token=...`) leaks credentials into proxy, CDN, and server access logs; authenticate via `Sec-WebSocket-Protocol` or a short-lived ticket exchange.
Source Context: Authenticated WebSocket gateway
Evidence: HTTP proxies and load balancers log full request URLs including query parameters by default.
