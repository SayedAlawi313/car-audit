# Candidate: IoT Firmware Without Anti-Rollback Counter Allows Downgrade Exploits

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Deploying signed OTA firmware without incrementing a hardware monotonic security-version counter (eFuse) allows attackers with physical flash access to downgrade devices to an older signed image with known CVEs. Enforce anti-rollback security-version checks in the bootloader.
Source Context: Secure-boot IoT device firmware update architecture
Evidence: Security audits demonstrate flashing an older factory-signed binary bypasses patched vulnerabilities when anti-rollback is disabled.
