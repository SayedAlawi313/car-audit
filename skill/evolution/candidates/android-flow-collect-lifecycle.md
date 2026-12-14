# Flow collectAsState Without Lifecycle Awareness
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[Flow collectAsState Background Resource Leak]**: Collecting Flows in Compose using standard collectAsState() instead of collectAsStateWithLifecycle() keeps upstream flows active when app is backgrounded. -> Use collectAsStateWithLifecycle(minActiveState = Lifecycle.State.STARTED) for all UI flow collections.
- **Source Context:** Compose Flow lifecycle collection
- **Evidence:** Runtime exception and validation trace for android-flow-collect-lifecycle
