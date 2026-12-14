# IPv6-only cellular network IPv4 blackhole
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[IPv6-only cellular network IPv4 blackhole]**: - **IPv6-only cellular network IPv4 blackhole**: Hardcoding IPv4 literals (e.g., `8.8.8.8`) for pings or backend calls bypasses carrier DNS64/NAT64 on IPv6-only cellular networks and fails with `ENETUNREACH`; always use FQDNs.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
