# Candidate: ConnectivityManager Report Network Connectivity Security Exception
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Invoking ConnectivityManager reportNetworkConnectivity on invalid Network handles or without ACCESS_NETWORK_STATE permission throws SecurityException. Validate active Network handle before reporting evaluation status.
Source Context: Native Android network quality evaluator module
Evidence: SecurityException thrown on ConnectivityManager reportNetworkConnectivity call when evaluating stale network handle
