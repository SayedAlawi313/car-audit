# Candidate: Recursive Object Merge Without __proto__ Guard Enables Prototype Pollution

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Merging untrusted JSON objects recursively in JavaScript without rejecting `__proto__`, `constructor`, and `prototype` keys pollutes `Object.prototype` across the process. Use `Object.create(null)` maps or explicitly skip prototype keys during deep merges.
Source Context: Node.js API merging user-supplied configuration or filter JSON
Evidence: A payload containing `{"__proto__": {"isAdmin": true}}` elevates privileges on unrelated objects.
