# Candidate: Require Dual-Bank OTA With Post-Boot Rollback Confirmation

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md

Rule: Use dual-bank (A/B) flash partitioning with a bootloader watchdog rollback timer that requires explicit post-boot application health confirmation, because single-bank in-place updates or unconfirmed boots brick remote devices on power loss or regression.

Source Context: technology hardware-and-robotics iot-connectivity-and-ota

Evidence: Observed in field IoT deployments where a bad TLS configuration in an OTA image prevented cloud check-in and permanently stranded devices without automatic rollback.
