# Candidate: API Docs Search Index Stemming Acronym Precision Loss

Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: When indexing technical documentation with aggressive stemming algorithms, short technical acronyms are stemmed into common words, degrading search relevance; apply custom stop-word and non-stemmed token protection rules for domain-specific acronyms.
Source Context: Technical documentation portal full-text search indexing engine
Evidence: Documentation search queries for acronyms returned unrelated generic pages due to token stemming.
