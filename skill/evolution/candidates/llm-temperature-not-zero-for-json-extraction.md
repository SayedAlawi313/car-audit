# Candidate: High Sampling Temperature Corrupts Deterministic Extraction Tasks

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Running invoice, entity, or classification extraction prompts at `temperature >= 0.7` introduces random hallucinations and inconsistent field formatting across retries. Set `temperature = 0` for all deterministic extraction and routing calls.
Source Context: Production document-extraction LLM pipeline
Evidence: Identical invoices yield different extracted totals or invented line items when sampled at default `temperature = 1.0`.
