# Candidate: DMA Transfers Read Stale Data Without CPU Cache Invalidation

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Reading or writing DMA buffers on Cortex-M7 or Cortex-A MCUs with D-Cache enabled without calling `SCB_CleanDCache` before TX or `SCB_InvalidateDCache` after RX causes silent data corruption. Align DMA buffers to 32-byte cache lines and manage cache coherency explicitly.
Source Context: High-speed SPI and Ethernet DMA driver on cached MCU
Evidence: DMA peripheral reads stale zeros from RAM while updated data sits dirty in the CPU data cache.
