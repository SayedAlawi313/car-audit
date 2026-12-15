# Candidate: Python Mutable Default Argument Shared Across Calls

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Defining a Python function with a mutable default argument (`def f(items=[])`) evaluates the default once at function definition time and shares it across all calls. Default to `None` and allocate a fresh object inside the function body.
Source Context: Python CLI or helper function accumulating items across invocations
Evidence: Subsequent calls that omit the optional parameter inherit mutations from earlier calls, causing cross-request data leakage.
