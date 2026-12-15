# Candidate: IoT MQTT QoS 0 Drops Critical Events During Cellular Handoffs

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Publishing critical device alerts or state transitions over MQTT with `QoS 0` silently loses messages whenever cellular or Wi-Fi links briefly drop. Use `QoS 1` with an offline flash ring-buffer for critical telemetry.
Source Context: Cellular or Wi-Fi IoT sensor fleet reporting state events
Evidence: Brief RF dropouts cause silent alert loss under `QoS 0` with no broker acknowledgment.
