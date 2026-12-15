# Candidate: IoT Bootloader Accepts Unsigned OTA Firmware Images

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Downloading OTA firmware over HTTPS without verifying an asymmetric cryptographic signature (ECDSA/Ed25519) in the bootloader allows compromised CDNs or local MITM proxies to flash arbitrary firmware. Enforce secure-boot signature verification before booting new images.
Source Context: Connected IoT device firmware update bootloader
Evidence: Devices accept tampered binary payloads if TLS is terminated at a compromised edge proxy and no image signature is checked.
