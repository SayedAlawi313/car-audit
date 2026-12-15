# Candidate: Synchronous Event Handler Work Degrades INP
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Running heavy synchronous filtering or JSON parsing inside click or input handlers blocks the main thread and degrades Interaction to Next Paint (INP); yield to the browser or offload heavy work to a Web Worker.
Source Context: Interactive data table and filter UI
Evidence: Long tasks exceeding 200ms inside input handlers delay visual frame presentation on user interaction.
