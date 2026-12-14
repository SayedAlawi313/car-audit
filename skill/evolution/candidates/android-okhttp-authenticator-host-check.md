# OkHttp Authenticator Redirect Host Check
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[OkHttp Authenticator Redirect Host Check]**: Blindly attaching a refreshed `Authorization` header inside `OkHttp` `Authenticator` after a 401 redirect leaks tokens to third-party hosts; validate `response.request.url.host` against your trusted backend domain first.
- **Source Context:** Generic Android OkHttp Authenticator security (PR #97)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
