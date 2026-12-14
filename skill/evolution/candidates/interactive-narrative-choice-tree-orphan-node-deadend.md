# Candidate: Interactive Narrative Choice Tree Orphan Node Deadend

Target: playbooks/creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching.md
Rule: When designing branching interactive narrative scripts, omitting return transitions on non-fatal choice branches leaves narrative state locked in orphan dead-ends; run graph traversal linting to ensure every branch reaches a valid outcome node.
Source Context: Interactive narrative game script and branching dialogue engine
Evidence: Narrative engine halted execution when player selected minor dialogue option that lacked a downstream continuation link.
