# Candidate: Spec Inconsistent RFC 2119 Requirement Keywords
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Mixing casual lowercase modal verbs with uppercase RFC 2119 keywords (`MUST`, `SHOULD`, `MAY`) without a conformance clause leaves mandatory versus optional behavior ambiguous; declare RFC 2119 usage explicitly and reserve uppercase keywords strictly for normative requirements.
Source Context: Technical specification authoring
Evidence: Implementers treat lowercase "should" as optional while auditors treat it as mandatory when RFC 2119 conformance is not explicitly scoped.
