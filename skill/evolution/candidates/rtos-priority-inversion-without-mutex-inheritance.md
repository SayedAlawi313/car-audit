# Candidate: RTOS Priority Inversion Stalls High-Priority Control Task

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Sharing a binary semaphore between a low-priority logging task and a high-priority control task allows medium-priority tasks to preempt the lock holder indefinitely (priority inversion). Use a mutex with priority inheritance enabled (`xSemaphoreCreateMutex`).
Source Context: FreeRTOS or Zephyr real-time embedded firmware
Evidence: High-priority motor-control deadlines miss sporadically when medium-priority telemetry tasks preempt a low-priority lock holder.
