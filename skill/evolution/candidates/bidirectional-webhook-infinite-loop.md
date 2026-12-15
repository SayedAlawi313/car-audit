# Bidirectional Webhook Infinite Loop
- **Target:** skill/playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
- **Rule:** * **[Bidirectional Webhook Infinite Loop]**: Unfiltered webhook triggers in bidirectional syncs cause infinite update loops -> Check for update origin or use dedicated sync service accounts to break loops
- **Source Context:** No-code automation platform integrating two ticketing systems
- **Evidence:** API quota exhaustion and identical ticket update timestamps looping repeatedly between the two systems
