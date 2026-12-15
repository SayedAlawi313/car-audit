# Candidate: LLM System Prompt Persona Loss On Extended Multi-Turn
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Appending long user conversation turns without repeating core system persona directives causes model instruction drift. Re-inject system persona constraints into conversation history at fixed turn intervals.
Source Context: Conversational AI assistant dialogue engine
Evidence: Assistant drops required tone constraints and output formatting after conversation history exceeds 20 turns
