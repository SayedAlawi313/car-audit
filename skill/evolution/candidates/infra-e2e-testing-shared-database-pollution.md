# Candidate: E2E Test Suite Shared Database Pollution
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Running automated E2E test suites against a persistent shared test database without per-test transaction rollbacks causes non-deterministic test failures. Isolate test databases using dynamic containers or transaction rollbacks.
Source Context: Automated integration and E2E testing framework
Evidence: CI test suite fails randomly due to leftover database records created by preceding test runs
