# Flow collectAsState Without Lifecycle Awareness
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Flow collectAsState Background Resource Leak]**: Collecting Flows in Compose using standard collectAsState() instead of collectAsStateWithLifecycle() keeps upstream flows active when app is backgrounded. -> Use collectAsStateWithLifecycle(minActiveState = Lifecycle.State.STARTED) for all UI flow collections.
- **Source Context:** Compose Flow lifecycle collection
- **Evidence:** Runtime exception and validation trace for android-flow-collect-lifecycle
