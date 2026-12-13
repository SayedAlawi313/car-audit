# Retrofit Coroutine Cancellation Exception Swallow
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Retrofit Coroutine Cancellation Swallow]**: Catching generic Exception in Retrofit repository calls accidentally intercepts CancellationException, breaking Structured Concurrency cancellation propagation. -> Re-throw CancellationException when catching Exception blocks around suspend Retrofit calls.
- **Source Context:** Retrofit coroutine exception handling
- **Evidence:** Runtime exception and validation trace for android-retrofit-coroutine-cancel
