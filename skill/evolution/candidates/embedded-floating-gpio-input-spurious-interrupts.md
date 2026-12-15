# Candidate: Floating CMOS GPIO Input Triggers Spurious Interrupts and Current Draw

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Leaving unused or open-drain MCU GPIO inputs floating without an internal or external pull-up/pull-down resistor allows electromagnetic noise to toggle the input buffer, causing spurious interrupts and excess sleep-mode current. Configure explicit pulls or analog-input mode on unused pins.
Source Context: Low-power embedded MCU board bring-up
Evidence: Sleep current measures 10x above datasheet spec until floating GPIO pins are tied to defined logic levels.
