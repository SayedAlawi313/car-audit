# Candidate: RAG Chunks Missing Heading Breadcrumbs
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Splitting long documents into chunks without prepending the document title and section heading path strips pronouns and conditional scope of their subject, hurting retrieval and grounding; prepend hierarchical heading breadcrumbs to every chunk before embedding.
Source Context: Document chunking and context enrichment
Evidence: Chunks starting mid-section with "This limit applies to..." fail semantic matching for the parent feature unless the section title is prepended.
