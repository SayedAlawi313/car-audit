# Candidate: Single-Partition IoT OTA Update Bricks Devices on Power Loss

Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Flashing an OTA firmware image directly over the active boot partition without an A/B dual-slot bootloader leaves devices permanently bricked if power drops mid-write. Use dual-slot A/B partitioning with automatic rollback on failed boot health checks.
Source Context: Field-deployed IoT device firmware OTA pipeline
Evidence: Battery-powered devices that lose power during single-slot flash writes require physical SWD/JTAG recovery.
