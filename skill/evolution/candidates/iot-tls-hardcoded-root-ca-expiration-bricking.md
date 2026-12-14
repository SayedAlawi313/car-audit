# Candidate: IoT Firmware Pinning Leaf TLS Certificate Bricks Fleet on Renewal

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Hardcoding a short-lived server leaf certificate instead of a long-lived Root CA bundle in IoT device flash bricks the entire fleet's cloud connectivity when the server certificate rotates. Pin the Root CA bundle and support OTA CA rotation.
Source Context: Embedded IoT device connecting to cloud MQTT or HTTPS broker
Evidence: Devices lose cloud connectivity permanently after automatic 90-day Let's Encrypt leaf-certificate renewal.
