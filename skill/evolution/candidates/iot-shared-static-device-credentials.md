# Candidate: Provision Unique Per-Device Credentials for IoT Fleets

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md

Rule: Provision unique per-device X.509 certificates or hardware-backed keys (secure element or TPM) rather than flashing a shared static symmetric key or wildcard certificate across the fleet, because a single physical flash dump otherwise compromises every device.

Source Context: technology hardware-and-robotics iot-connectivity-and-ota

Evidence: Observed in fleet security audits where extracting a shared MQTT credential from one field unit allowed spoofing telemetry from any device.
