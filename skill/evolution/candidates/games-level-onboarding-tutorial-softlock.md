# Candidate: Game Tutorial Soft-Lock UI Input Freeze
Target: playbooks/technology/games-and-interactive/level-design-and-onboarding.md
Rule: Disabling general player UI input during forced onboarding step without action completion timeout soft-locks player progress if target objective triggers fail. Add an automated fallback timer to restore UI interactivity.
Source Context: Mobile game introductory tutorial sequence
Evidence: Player UI remains frozen in tutorial overlay when required target object fails to spawn on screen
