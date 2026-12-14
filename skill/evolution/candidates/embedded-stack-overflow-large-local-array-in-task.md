# Candidate: Large Stack Buffers in RTOS Tasks Cause Silent Stack Overflow

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Allocating large temporary arrays (e.g., `uint8_t buf[2048]`) on the stack inside a fixed-size RTOS task corrupts adjacent task TCBs and triggers hard faults. Allocate large buffers statically or from a bounded pool, and enable stack high-water-mark checks.
Source Context: Real-time embedded RTOS task implementation
Evidence: Firmware crashes with random HardFaults only when a specific parsing function executes inside a 2 KB task stack.
