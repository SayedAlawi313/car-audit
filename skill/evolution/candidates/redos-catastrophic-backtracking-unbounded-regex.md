# Candidate: Evil Regex With Nested Quantifiers Enables ReDoS DoS

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Running user-supplied strings against regular expressions with nested quantifiers (such as `(a+)+`) on a single-threaded event loop causes catastrophic backtracking and CPU hang (ReDoS). Use linear-time RE2 engines, bound input lengths, or avoid nested quantifiers.
Source Context: Input validation middleware in Node.js or Python
Evidence: A 30-character crafted input stalls the Node.js event loop for several seconds.
