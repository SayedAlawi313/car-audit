# Candidate: Spec Missing Deprecation and Sunset Window
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Specifying breaking schema or API field removals without a deprecation window, `Sunset` header, or dual-read/dual-write period breaks existing consumers on rollout; define an explicit backward-compatibility horizon and sunset date before implementation.
Source Context: Schema and API evolution specs
Evidence: Breaking field changes shipped without a documented sunset window force emergency rollbacks when downstream clients fail to parse the new contract.
