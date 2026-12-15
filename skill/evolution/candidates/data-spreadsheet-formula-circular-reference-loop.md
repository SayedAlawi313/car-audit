# Candidate: Financial Spreadsheet Model Circular Reference Calculation Loop
Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Authoring financial spreadsheet data models with unhandled self-referencing cell formulas causes calculation stack overflow errors. Enable iterative calculation limits or break circular dependency loops.
Source Context: Financial forecasting data spreadsheet model
Evidence: Spreadsheet engine throws circular reference warning and returns #REF errors across dependent financial metrics
