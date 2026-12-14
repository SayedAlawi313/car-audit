# Candidate: Disabled Brown-Out Detector Corrupts MCU Flash on Battery Sag

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Disabling the microcontroller's hardware Brown-Out Detector (`BOD`) to save microamps allows the CPU to execute erratic instructions and corrupt internal flash/EEPROM when battery voltage sags below spec. Enable `BOD` above the minimum flash-write voltage.
Source Context: Battery-powered embedded sensor node
Evidence: Devices returning from deep-discharge events fail to boot due to corrupted flash configuration pages.
