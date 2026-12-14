# Candidate: Silkscreen Ink Overlapping SMD Pads Causes Tombstoning

Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Placing component designators or polarity silkscreen directly over exposed copper pads contaminates the solderable surface and causes tombstoning or cold joints on 0402/0603 passives. Enforce a minimum 0.15 mm silkscreen-to-mask-opening clearance in DRC.
Source Context: Surface-mount PCB silkscreen and DFM review
Evidence: Automated optical inspection flags lifted 0402 resistors where silkscreen ink intruded onto pad edges.
