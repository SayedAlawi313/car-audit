# Candidate: Dynamic malloc/free in Long-Running Firmware Causes Heap Fragmentation

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Repeatedly calling `malloc()` and `free()` for variable-sized packets inside a 24/7 embedded MCU without an MMU fragments the heap until allocations fail despite plenty of total free RAM. Use fixed-size static memory pools (`osPool` / `k_mem_slab`) instead.
Source Context: Always-on embedded IoT or robotics firmware
Evidence: Devices run cleanly for 48 hours and then crash on `NULL` allocation from fragmented heap blocks.
