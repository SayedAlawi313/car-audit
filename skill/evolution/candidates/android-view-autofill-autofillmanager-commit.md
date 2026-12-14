# AutofillManager commit context
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[AutofillManager commit]**: Forgetting to call commit() prevents save prompts -> Call autofillManager.commit() explicitly when form submission succeeds
- **Source Context:** Generic Android AutofillManager
- **Evidence:** Android OS never prompts user to save credentials after successful login
