# ViewModel onCleared Coroutines
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[ViewModel Coroutines]**: viewModelScope cancels on clear -> Do not use viewModelScope for critical writes that must outlive the screen
- **Source Context:** Generic Android ViewModel Lifecycle
- **Evidence:** Database write is aborted silently when user presses back button during save
