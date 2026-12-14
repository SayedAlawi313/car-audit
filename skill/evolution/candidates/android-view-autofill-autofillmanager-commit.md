# AutofillManager commit context
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[AutofillManager commit]**: Forgetting to call commit() prevents save prompts -> Call autofillManager.commit() explicitly when form submission succeeds
- **Source Context:** Generic Android AutofillManager
- **Evidence:** Android OS never prompts user to save credentials after successful login
