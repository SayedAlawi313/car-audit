# Candidate: iOS APNs Push Token Environment Sandbox Mismatch

Target: playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: Development (Sandbox) APNs device tokens sent to the Production APNs gateway are silently dropped without alerting the client; explicitly segregate tokens by environment.
Source Context: Mobile push notification delivery gateway environment targeting.
Evidence: Valid device tokens returning unregistered errors in production endpoints when generated via Xcode debugger builds.