# Candidate: Flaky Test Sleep Dependency
Target: playbooks/technology/software/testing-and-qa.md
Rule: Using fixed Thread.sleep() or arbitrary delay timers in integration tests introduces test flakiness under heavy CI server load. Fix: Replace fixed sleep calls with polling assertion utilities (waitility or waitForCondition) that explicitly wait for state conditions to turn true.
Source Context: testing an asynchronous message processing pipeline in CI/CD.
Evidence: The integration test passes on fast developer laptops but fails 30% of the time on congested multi-tenant CI runners.
