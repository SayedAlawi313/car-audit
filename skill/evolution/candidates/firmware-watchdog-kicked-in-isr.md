# Candidate: Kick Hardware Watchdogs From Task Health Checks, Not ISRs

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md

Rule: Feed the hardware watchdog only after verifying that critical RTOS tasks have checked in during the current epoch, rather than kicking it unconditionally inside a periodic timer ISR, because ISR-based kicking masks deadlocked application tasks and prevents automatic recovery.

Source Context: technology hardware-and-robotics embedded-firmware-and-rtos

Evidence: Observed in field sensor nodes where a deadlocked network task stayed hung for weeks because a SysTick ISR kept resetting the watchdog.
