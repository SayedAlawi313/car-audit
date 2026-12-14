# Candidate: Feeding Hardware Watchdog Inside Timer ISR Masks Main-Loop Deadlocks

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Resetting the hardware watchdog timer (`WDT`) inside a periodic timer interrupt (ISR) keeps the watchdog alive even when the main application loop or RTOS tasks are completely deadlocked. Feed the watchdog only from the lowest-priority health-check task after all worker heartbeats pass.
Source Context: Embedded microcontroller firmware reliability design
Evidence: Field devices hang indefinitely with frozen application logic because the timer ISR continues kicking the WDT.
