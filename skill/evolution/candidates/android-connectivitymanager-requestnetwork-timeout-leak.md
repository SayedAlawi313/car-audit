# ConnectivityManager requestNetwork Timeout Unregistered Leak
- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[ConnectivityManager requestNetwork Timeout Unregistered Leak]**: Invoking ConnectivityManager.requestNetwork() without supplying a timeout parameter or unregistering callback instances -> Specify 	imeoutMs in network requests or explicitly unregister NetworkCallback instances in onStop to prevent background IPC leaks.
- **Source Context:** Generic Android ConnectivityManager network callbacks audit
- **Evidence:** Un-timeout network requests keep cellular or Wi-Fi radio interfaces active indefinitely, causing excessive battery drain.
