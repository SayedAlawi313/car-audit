# Candidate: Playwright networkidle Flakes on Pages With Polling or Analytics

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Using `waitForLoadState('networkidle')` in Playwright tests causes intermittent timeouts on pages that open WebSockets, SSE streams, or periodic analytics beacons. Assert on specific DOM locators or `waitForResponse()` for the target API call instead.
Source Context: End-to-end browser test suite for a modern web application
Evidence: Adding a background telemetry heartbeat causes `networkidle` waits to hang for the full 30s test timeout.
