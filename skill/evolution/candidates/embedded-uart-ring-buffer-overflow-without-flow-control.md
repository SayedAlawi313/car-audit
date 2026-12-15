# Candidate: High-Baud UART Drops Bytes Without DMA or Ring-Buffer Flow Control

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Reading high-speed UART (115200+ baud) byte-by-byte in a polling loop or small FIFO without DMA/ring-buffer buffering or RTS/CTS flow control drops bytes during flash writes or ISR bursts. Use DMA circular-buffer RX with idle-line interrupts.
Source Context: Embedded MCU communicating with a cellular modem or GPS module over UART
Evidence: Occasional missing bytes corrupt AT-command responses whenever another ISR disables interrupts briefly.
