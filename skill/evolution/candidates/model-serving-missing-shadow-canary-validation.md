# Candidate: Direct 100% Model Swap Without Shadow or Canary Traffic

Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Replacing a production ML model at 100% traffic in one step without shadow-mode scoring or a 5% canary rollout exposes all users to silent output-distribution shifts or latency regressions. Run shadow traffic first, then ramp via canary.
Source Context: Production ML model deployment pipeline
Evidence: A newly quantized model passes offline unit tests but degrades business conversion metrics across 100% of traffic on cutover.
