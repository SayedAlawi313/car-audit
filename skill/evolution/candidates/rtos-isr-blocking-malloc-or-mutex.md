# Candidate: Forbid Blocking Calls and Heap Allocation Inside ISRs

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md

Rule: Defer work from interrupt service routines to a RTOS task via `FromISR` queues or task notifications rather than calling `malloc`, `printf`, or blocking mutexes inside the ISR, because non-reentrant heap or blocking calls cause deadlocks and watchdog resets.

Source Context: technology hardware-and-robotics embedded-firmware-and-rtos

Evidence: Observed in FreeRTOS firmware audits where `printf` and dynamic allocation inside UART/GPIO ISRs caused sporadic hard faults under load.
