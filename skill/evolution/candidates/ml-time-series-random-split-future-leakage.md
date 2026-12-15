# Candidate: Random Train-Test Split on Time-Series Data Leaks Future Patterns

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Using `train_test_split(shuffle=True)` on time-ordered events lets future observations leak into training folds, inflating backtest accuracy. Use chronological walk-forward splits with a purge gap between train and validation windows.
Source Context: Forecasting or fraud-detection time-series ML pipeline
Evidence: Models achieving 0.95 AUC on shuffled splits drop below 0.60 when evaluated on strictly future weeks.
