# Candidate: Skill Frontmatter YAML Multiline Scalar Parse Error

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Using YAML multiline block scalars in skill frontmatter description fields causes simple regex-based index parsers to truncate or mangle metadata, leading to silent routing failures. Use single-line strings for all frontmatter description values.
Source Context: Agent skill registry index parser
Evidence: Skill router fails to extract description field when multiline block scalar indicator is used in frontmatter.
