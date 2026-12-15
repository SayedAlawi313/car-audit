# Candidate: PCB Panel Omitting Global Fiducials Causes SMT Placement Skew

Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Sending Gerber files to SMT assembly without at least three asymmetric global fiducial markers and local fine-pitch fiducials causes pick-and-place vision alignment errors on QFN/BGA parts. Add 1 mm bare-copper fiducials with 2 mm solder-mask clearance.
Source Context: Surface-mount PCB design for automated assembly
Evidence: Fine-pitch ICs land rotated or shifted off pads when pick-and-place machines lack optical fiducials.
