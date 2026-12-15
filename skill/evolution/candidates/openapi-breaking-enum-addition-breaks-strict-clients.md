# Candidate: Adding Response Enum Values Breaks Strict Clients
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Adding a new value to an OpenAPI response enum without versioning breaks strict generated clients that throw on unknown enum variants; treat response enums as open or version the endpoint before adding values.
Source Context: Versioned public REST API contract
Evidence: Strongly typed SDKs generated from OpenAPI fail deserialization when encountering an unrecognized enum string.
