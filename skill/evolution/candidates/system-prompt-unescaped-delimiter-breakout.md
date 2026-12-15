# Candidate: System Prompt Unescaped Delimiter Breakout
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Wrapping untrusted input in XML-style delimiters without escaping or stripping matching closing tags lets adversarial input close the data block early and inject instructions; escape closing delimiter tags or use randomized per-request boundary tokens.
Source Context: Prompt template delimiter isolation
Evidence: An input containing a literal closing tag prematurely exits the data wrapper, allowing subsequent text to appear at the surrounding instruction level.
