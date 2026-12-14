# Candidate: RAG Ingestion of Unsanitized Web Pages Enables Indirect Prompt Injection

Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Indexing scraped web pages or user tickets into an agent's RAG store without marking retrieved chunks as untrusted data allows hidden instructions in those documents to trigger unauthorized tool calls. Isolate retrieved text in data delimiters and require user confirmation for state-changing tools.
Source Context: Customer-support or research agent using RAG over external content
Evidence: Hidden HTML text in an ingested support ticket instructs the agent to invoke account-modification tools.
