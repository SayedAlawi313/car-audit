# Candidate: iOS Swift Structured Concurrency Task Leak in Unobserved ViewLifecycle

Target: playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: Spawning unstructured `Task` instances inside SwiftUI views without cancellation bindings leaks background work when views disappear -> Use `.task` modifier or structured observation.
Source Context: iOS Swift concurrency and SwiftUI lifecycle audit
Evidence: Network requests continuing indefinitely after user navigates away from view.
