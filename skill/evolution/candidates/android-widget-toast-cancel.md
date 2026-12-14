# Toast cancel queuing
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Toast Queuing]**: Multiple quick toasts queue and delay UI -> Cache toast instance and call toast.cancel() before showing a new one
- **Source Context:** Generic Android Toast UX
- **Evidence:** User is forced to watch 10 consecutive toasts play out over 20 seconds
