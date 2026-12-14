# Candidate: Missing Solder Mask Dam Between Fine-Pitch IC Pins Causes Bridges

Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Designing 0.4 mm or 0.5 mm pitch QFP/QFN footprints with oversized solder-mask openings eliminates the solder-mask web between adjacent pins, causing solder bridges during reflow. Verify minimum 0.08-0.10 mm solder-mask sliver width with the fab house.
Source Context: Fine-pitch SMD PCB layout for automated reflow
Evidence: Reflowed boards show recurring pin-to-pin shorts on 0.5 mm pitch microcontrollers where mask dams are missing.
