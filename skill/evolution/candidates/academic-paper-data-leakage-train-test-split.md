# Candidate: Normalization Before Train-Test Split Causes Evaluation Leakage

Target: playbooks/knowledge-and-communication/education-and-academia/academic-papers-and-rebuttals.md
Rule: Computing dataset-wide scaling, imputation, or feature selection before splitting into train and test sets leaks test-set distribution statistics into training and inflates reported accuracy. Fit all preprocessing transforms strictly on the training fold.
Source Context: Academic machine learning benchmark evaluation
Evidence: Models evaluated with pre-split normalization drop sharply on held-out production data.
