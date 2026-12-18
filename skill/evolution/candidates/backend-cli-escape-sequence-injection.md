# Candidate: Escape Untrusted Terminal Control Characters

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Escape or remove untrusted terminal control characters before displaying user-controlled text; ANSI cursor and color sequences can hide or falsify surrounding CLI output.
Source Context: CLI displaying a user-supplied profile name
Evidence: Control sequences can reposition the cursor or alter terminal styling, making adjacent instructions appear different from their actual output.
