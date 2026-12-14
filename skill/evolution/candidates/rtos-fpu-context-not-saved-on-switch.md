# Candidate: Enable Lazy FPU Context Stacking in RTOS Task Switches

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md

Rule: Enable FPU hardware support and RTOS FPU context-saving (`configENABLE_FPU`) across all tasks and ISRs that perform floating-point math, because unstacked FPU registers are silently corrupted during preemptive context switches.

Source Context: technology hardware-and-robotics embedded-firmware-and-rtos

Evidence: Observed in Cortex-M4F control loops where sensor-fusion tasks produced intermittent NaNs until RTOS FPU lazy stacking was enabled.
