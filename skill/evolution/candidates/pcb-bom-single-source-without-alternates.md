# Candidate: Qualify Pin-Compatible Alternates for Critical BOM Parts

Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md

Rule: Specify at least one pin-compatible, lifecycle-active alternate MPN for every critical passives, regulator, and transceiver in the BOM before releasing Gerbers for assembly, because single-source components stall SMT production when lead times spike or parts go NRND.

Source Context: technology hardware-and-robotics bom-and-dfm-manufacturing

Evidence: Observed in hardware EVT-to-DVT builds where a single-sourced buck regulator went out of stock and forced a full PCB respin.
