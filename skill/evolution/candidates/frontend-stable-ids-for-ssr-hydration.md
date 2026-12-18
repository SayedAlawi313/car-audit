# Candidate: Use Stable IDs Across Server Rendering and Hydration

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not generate rendered IDs with `Math.random()`; use deterministic IDs or the framework's stable ID hook so server markup and client hydration produce the same attributes.
Source Context: Server-rendered form with dynamically labeled controls
Evidence: Different server and client IDs cause hydration mismatches and can break label-to-control associations.
