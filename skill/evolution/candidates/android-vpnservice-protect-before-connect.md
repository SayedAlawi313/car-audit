# VpnService.protect(socket) Called After socket.connect() Causing Routing Loop

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Always call `VpnService.protect(socket)` before calling `socket.connect()` on sockets that carry the VPN tunnel's own upstream traffic.
- **Source Context:** Android `VpnService.protect()` (API 14+).
- **Evidence:** Calling `VpnService.protect(socket)` after `socket.connect()` routes the VPN tunnel's own upstream traffic back through the TUN interface, creating an infinite routing loop.
