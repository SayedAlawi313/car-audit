# Candidate: Cellular IoT PSM Deep Sleep Drops Server-Initiated Downlinks

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Enabling LTE-M/NB-IoT Power Saving Mode (PSM) with multi-hour sleep intervals makes devices unreachable for server-initiated commands until their next uplink wake-up. Queue downlink commands in the broker/shadow and deliver them on the device's next check-in window.
Source Context: Battery-powered LTE-M or NB-IoT field device
Evidence: Operators see command timeouts when sending immediate RPCs to sleeping cellular devices.
