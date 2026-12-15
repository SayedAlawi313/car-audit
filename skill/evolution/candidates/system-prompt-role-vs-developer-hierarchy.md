# Candidate: System Prompt Role vs Developer Role Hierarchy
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Sending `system` role messages to model endpoints that enforce the `developer` role for instruction hierarchy causes API rejections or priority downgrades; map application instructions to `developer` where required by the target model contract.
Source Context: Multi-provider prompt role mapping
Evidence: Reasoning and newer chat APIs designate `developer` as the authoritative instruction role above `user` and reject or remap legacy `system` messages.
