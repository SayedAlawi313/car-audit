# Compose FocusRequester Detached
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[FocusRequester Detached]**: Requesting focus before view is attached crashes -> Use LaunchedEffect or wait for onGloballyPositioned before focusRequester.requestFocus()
- **Source Context:** Generic Android Compose Focus Management
- **Evidence:** java.lang.IllegalStateException: FocusRequester is not initialized
