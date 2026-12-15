# Candidate: IoT Device Without RTC or NTP Sync Fails TLS Certificate Checks

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Booting an IoT MCU without a battery-backed RTC or pre-TLS NTP time sync leaves the system clock at `1970-01-01`, causing all TLS `notBefore` certificate checks to fail. Sync time via SNTP before opening TLS connections.
Source Context: Embedded IoT device connecting to cloud TLS endpoints
Evidence: Cold-booted devices fail TLS handshakes with `X509_V_ERR_CERT_NOT_YET_VALID` until SNTP sets the current year.
