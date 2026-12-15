# Candidate: Markdown Parser Nested Quote Overflow
Target: skill/playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Enforce recursion limits on nested blockquote and list rendering in markdown documentation parsers to prevent stack overflow.
Source Context: Technical documentation site builder and previewer
Evidence: Deeply nested blockquotes (>100 levels) trigger call stack limit exceeded crashes during static site build generation.
