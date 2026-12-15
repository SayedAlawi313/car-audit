# Candidate: ADR Superceded Status Dependency Link Rot

Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: When deprecating architecture decision records, changing an ADR's status to Superceded without updating referencing downstream ADRs leaves architectural rationale ambiguous; update all dependent ADRs with bidirectional cross-links.
Source Context: Software architecture decision record repository maintenance
Evidence: Engineering team implemented deprecated pattern because active ADR referenced a superseded decision without a forward link.
