# Candidate: Add Exponential Backoff and Jitter to IoT Reconnects

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md

Rule: Apply truncated exponential backoff with randomized jitter to MQTT and HTTPS reconnect loops rather than retrying on a fixed interval, because synchronized fleet reconnects after a broker or cellular outage create a thundering herd that prolongs downtime.

Source Context: technology hardware-and-robotics iot-connectivity-and-ota

Evidence: Observed in connected-device fleets where a 5-second fixed reconnect loop saturated TLS handshakes on the MQTT broker after every brief network blip.
