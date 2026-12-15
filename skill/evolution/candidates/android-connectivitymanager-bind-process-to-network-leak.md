# Candidate: ConnectivityManager Bind Process To Network Socket Leak
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Calling ConnectivityManager bindProcessToNetwork with null network handle after cellular fallback fails to unbind process sockets. Always pass null to bindProcessToNetwork explicitly when cellular network disconnects.
Source Context: Native Android network socket router component
Evidence: Process socket traffic remains pinned to disconnected cellular interface when bindProcessToNetwork is unhandled
