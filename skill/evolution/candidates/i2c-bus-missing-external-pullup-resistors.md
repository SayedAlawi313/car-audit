# Candidate: I2C Bus Hangs Without External Pull-Up Resistors

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Relying on weak internal MCU GPIO pull-ups (20-50 kOhm) for an I2C bus with multiple sensors or long traces rounds off rising edges and causes `NACK` or bus lockups at 400 kHz. Add external 2.2-4.7 kOhm pull-up resistors on `SDA` and `SCL`.
Source Context: Embedded microcontroller PCB communicating with I2C sensors
Evidence: I2C reads succeed at 100 kHz on a short bench wire but fail intermittently on the assembled PCB at 400 kHz.
