# NetworkSecurityConfig Cleartext Traffic Bypass
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[NetworkSecurityConfig Cleartext Traffic Bypass]**: Setting `cleartextTrafficPermitted="false"` in `network_security_config.xml` applies to `HttpURLConnection` and `OkHttp`, but third-party native libraries utilizing bare sockets may ignore this -> Enforce TLS strictly at the application layer or use VPN service restrictions for deeply nested native traffic.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** Wireshark packet capture shows plaintext HTTP traffic from a native tracking SDK despite `cleartextTrafficPermitted=false`.
