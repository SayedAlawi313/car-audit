# Candidate: Tailwind CSS Build Time Memory Spike on Deeply Nested Utility Classes

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Generating excessive arbitrary CSS utility combinations in template strings exhausts PostCSS memory limits -> Restrict dynamic class composition using design tokens.
Source Context: Tailwind CSS frontend compilation performance audit
Evidence: Node process out-of-memory crash during Tailwind JIT CSS compilation.
