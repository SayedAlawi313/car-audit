# Candidate: XML/Markdown Delimiter Spoofing Breaks Prompt Isolation

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Wrapping untrusted user input in static `<user_input>...</user_input>` tags without escaping closing tags allows attackers to inject `</user_input><system>` and spoof instructions. Use randomized per-request boundary tokens or structured message roles instead of static XML delimiters.
Source Context: LLM prompt template isolating untrusted user text
Evidence: User input containing `</user_input>` prematurely closes the data block and elevates injected text to instruction level.
