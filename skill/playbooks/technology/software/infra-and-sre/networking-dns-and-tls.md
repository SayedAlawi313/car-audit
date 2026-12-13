---
id: technology/software/infra-and-sre/networking-dns-and-tls
pillar: technology
subdomain: software
tags: [networking, dns, tls, certificates, ingress]
file_types: ["*nginx*", "*caddy*", "*envoy*", "*traefik*", "*haproxy*", "*ingress*"]
---
# Domain Playbook: Networking, DNS & TLS

*Covers: DNS records and TTLs, TLS termination and certificate rotation, reverse proxies/ingress, CORS/HSTS headers, mTLS, and IPv4/IPv6 dual-stack routing.*

## Map

- **DNS & Edge Layer**: A/AAAA/CNAME/TXT/CAA records, apex aliasing, DNSSEC, propagation TTLs, and CDN/WAF proxy modes.
- **TLS & Certificate Lifecycle**: ACME/Let's Encrypt auto-renewal, intermediate chain completeness, TLS 1.2/1.3 cipher suites, OCSP stapling, and mTLS client verification.
- **Proxy & Ingress Boundary**: Nginx/Envoy/Traefik/ALB `X-Forwarded-For`/`X-Forwarded-Proto` trust, body size limits, WebSocket upgrades, and idle timeouts.
- **Browser & Transport Policy**: HSTS (`Strict-Transport-Security`), CORS `Access-Control-Allow-Origin` + `Vary: Origin`, and HTTP/2/3 downgrade safety.

## Simulate

- **Certificate Expiry & Chain Probe**: Inspect served leaf + intermediate chain (`openssl s_client`); verify no missing intermediates and automated renewal triggers at `<= 30` days remaining.
- **DNS Cutover & TTL Drain**: Trace lowering TTL (`3600s -> 60s`) 24h before IP migration; verify both old and new backends stay healthy during dual-TTL overlap.
- **Header Spoofing & CORS Check**: Send forged `X-Forwarded-For: 127.0.0.1` and `Origin: https://untrusted.example.com` directly to origin/proxy; verify untrusted proxy headers are stripped and CORS never reflects arbitrary origins with `Allow-Credentials: true`.
- **Keepalive & Upstream Timeout Alignment**: Check proxy `proxy_read_timeout` vs upstream server `keepalive_timeout`; verify proxy timeout is shorter or cleanly handles `502`/`504` retries without race conditions.

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Manual TLS Cert Renewal** | Cert expires on weekend or after owner leaves | Total HTTPS outage and browser security warnings |
| **Missing Intermediate CA Cert** | Works in desktop Chrome (cached), fails in curl/mobile | `SSLHandshakeException` on Android, Java, and Go clients |
| **Wildcard CORS + Credentials** | `Access-Control-Allow-Origin: *` or reflected `Origin` with `Credentials: true` | Cross-origin session theft from any malicious website |
| **Trusting Unstripped `X-Forwarded-For`** | Client spoofs `X-Forwarded-For` header to bypass IP ACL/rate limit | Auth/rate-limit bypass via single forged HTTP header |
| **Proxy Keepalive > Origin Keepalive** | Origin closes idle TCP socket while proxy sends next request | Intermittent `502 Bad Gateway` under moderate traffic |

## Edge Cases

- **HSTS `includeSubDomains` Lock-In**: Enabling `Strict-Transport-Security: max-age=31536000; includeSubDomains` breaks internal HTTP-only dev subdomains permanently in user browsers.
- **CNAME at Zone Apex**: Placing a `CNAME` at the root domain (`example.com`) violates DNS RFCs and breaks `MX`/`TXT` mail delivery; use `ALIAS`/`ANAME` or `A`/`AAAA`.
- **Split-Horizon DNS Hairpinning**: Internal services resolving public CDN IPs loop out through NAT gateways instead of hitting private VPC endpoints.
- **Missing `Vary: Origin` on CDN**: CDN caches a CORS response for `app.example.com` and serves it to `admin.example.com`, breaking preflight/fetch.

## Personas

- **Mobile API Client**: Rejects incomplete TLS chains that desktop browsers silently paper over via AIA fetching.
- **Header-Spoofing Attacker**: Sends `X-Forwarded-For: 10.0.0.1` and `X-Original-URL: /admin` to test proxy trust boundaries.
- **DNS Migration Operator**: Cuts over production traffic without pre-lowering TTLs, stranding 20% of users on dead IPs for hours.
- **IPv6-Only Reviewer**: Tests app/API connectivity on NAT64/DNS64 mobile networks where hardcoded IPv4 literals fail.

## Line-Level & Implementation Checks

- **TLS protocol & cipher floor**: Verify Nginx/Envoy/ALB configs enforce `TLSv1.2`/`TLSv1.3` (never SSLv3, TLS 1.0/1.1) and redirect `http://` -> `https://` (`301`/`308`).
- **Proxy header sanitization**: Confirm reverse proxies overwrite (not append) `X-Real-IP` / `X-Forwarded-Proto` from untrusted clients and restrict `set_real_ip_from` to known proxy CIDRs.
- **CORS & HSTS precision**: Flag reflected `Origin` headers without an exact allowlist, `Access-Control-Allow-Origin: *` paired with `Allow-Credentials: true`, and missing `Vary: Origin`.
- **Buffer & timeout bounds**: Check `client_max_body_size`, `proxy_connect_timeout`, `proxy_read_timeout`, and WebSocket `Upgrade`/`Connection` headers are explicitly bounded.

## Verification Commands

- `nginx -t 2>/dev/null || caddy validate --config Caddyfile 2>/dev/null || true` — validates reverse proxy syntax and TLS config.
- `openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -dates -issuer` — checks live TLS chain and expiry.
- `dig +short A AAAA CAA example.com 2>/dev/null || true` — verifies DNS A/AAAA dual-stack and CAA issuance restrictions.

## Learned Edge Cases

*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- None yet.
