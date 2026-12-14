# Candidate: RTOS Task Stack Overflow Nested Interrupt Preemption

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: When configuring RTOS task stack sizes, failing to account for nested interrupt service routine stack allocation context causes silent memory corruption during high-frequency interrupt preemption; size task stacks for worst-case nested ISR depth.
Source Context: Microcontroller RTOS task scheduler and hardware interrupt handler
Evidence: Device crashed with hard fault handler assertion when high-priority peripheral ISR preempted active RTOS task.
