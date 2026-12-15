# Candidate: Cross Platform Bridge Unhandled Rejection Native Crash

Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: When invoking asynchronous native module methods from cross-platform JavaScript bridges, failing to catch rejected promises in native callbacks causes unhandled exception crashes in native threads; wrap all bridge method returns in explicit error callbacks.
Source Context: Cross-platform mobile application native module bridge layer
Evidence: Mobile application terminated abruptly when native location bridge threw uncaught permission exception across bridge boundary.
