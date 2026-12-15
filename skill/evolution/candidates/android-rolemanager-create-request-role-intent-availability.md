# Candidate: RoleManager Request Role Availability Check
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Invoking RoleManager createRequestRoleIntent on API 29+ without verifying isRoleAvailable throws IllegalArgumentException for unsupported roles. Query isRoleAvailable before launching role request intent.
Source Context: Native Android system role manager module
Evidence: IllegalArgumentException thrown when launching createRequestRoleIntent for system role unavailable on specific Android device build
