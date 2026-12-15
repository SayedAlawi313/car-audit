# Candidate: SPI CPOL/CPHA Mode Mismatch Bit-Shifts Sensor Data

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Initializing an MCU SPI peripheral with the wrong clock polarity (`CPOL`) or phase (`CPHA`) shifts sampled MISO bits by half a clock cycle, producing garbled or 1-bit-shifted sensor readings. Verify the target IC's datasheet timing diagram and set matching SPI Mode 0-3.
Source Context: Embedded firmware interfacing with an SPI ADC or IMU
Evidence: Register reads return `0xFF` or bit-shifted values despite clean logic-analyzer wiring.
