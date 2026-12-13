# Lifecycle repeatOnLifecycle Coroutine Leak
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[repeatOnLifecycle Misuse Outside STARTED]**: Invoking repeatOnLifecycle with Lifecycle.State.RESUMED inside background Service or Fragment without proper scope management causes coroutine suspension lockups. -> Use repeatOnLifecycle(Lifecycle.State.STARTED) strictly within Fragment viewLifecycleOwner.lifecycleScope.
- **Source Context:** Lifecycle-aware coroutine collection
- **Evidence:** Runtime exception and validation trace for android-lifecycle-repeat-on-lifecycle
