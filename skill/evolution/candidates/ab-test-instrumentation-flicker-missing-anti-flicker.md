# Candidate: Client-Side A/B Experiment Flicker Biases User Behavior

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Applying client-side A/B DOM mutations asynchronously after initial page paint causes users to briefly see the control layout flash before flipping to the variant (FOOC), biasing bounce and click rates. Use server-side / edge bucketing or a bounded anti-flicker hide snippet.
Source Context: Web frontend split experimentation SDK integration
Evidence: Variant users bounce at higher rates on slow connections due to visible layout jumps after first paint.
