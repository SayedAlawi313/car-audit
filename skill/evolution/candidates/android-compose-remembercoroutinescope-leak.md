# rememberCoroutineScope Network Leak
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[rememberCoroutineScope Cancellation]**: Coroutine cancelled if composable leaves composition -> Use ViewModel viewModelScope for long-running network mutations
- **Source Context:** Generic Android Compose Coroutine Scopes
- **Evidence:** API POST request silently aborts midway when user navigates away from the screen
