# OkHttp Disk Cache PII Leakage
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[OkHttp Disk Cache PII Leakage]**: Enabling disk `Cache` on an authenticated `OkHttpClient` writes PII/tokens to unencrypted disk when endpoints omit `Cache-Control: no-store`; force `no-store` via an `Interceptor` or use a separate cacheless client.
- **Source Context:** Generic Android OkHttp caching security (PR #97)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
