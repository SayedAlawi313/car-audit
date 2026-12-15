# Candidate: Include Global Fiducials and Respect Courtyard Clearances

Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md

Rule: Add at least three asymmetric global fiducial markers and enforce the assembly house's minimum component courtyard clearance in DRC before exporting Gerbers, because missing fiducials or tight courtyards cause pick-and-place misalignment and solder bridging.

Source Context: technology hardware-and-robotics bom-and-dfm-manufacturing

Evidence: Observed in SMT assembly runs where fine-pitch QFN packages bridged or shifted due to missing panel fiducials and overlapping passives.
