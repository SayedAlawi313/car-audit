# Candidate: Assessment Rubric Applies Negative Deductions Without Zero Floor

Target: playbooks/knowledge-and-communication/education-and-academia/assessments-and-grading-rubrics.md
Rule: Subtracting penalty points (e.g., for style or late submission) without clamping each rubric criterion or question at zero can yield negative scores that distort weighted course averages. Clamp every criterion score at `max(0, score)`.
Source Context: Automated or TA-graded exam and homework rubric
Evidence: Unclamped penalties on skipped sub-questions drag down earned points on unrelated sections.
