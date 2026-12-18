# Candidate: Keep Unused Library Code Out of Route Bundles

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Prefer tree-shakeable named or subpath imports and verify package side-effect metadata; importing a broad entry point can retain unused modules in the client bundle.
Source Context: Frontend route importing a utility package
Evidence: A root package import can include otherwise unused utilities when the package is not safely tree-shaken.
