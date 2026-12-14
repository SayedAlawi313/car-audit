# View.post on Detached View
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[View.post Detached]**: Runnable fails to execute if view is detached -> Check isAttachedToWindow before posting or use Handler
- **Source Context:** Generic Android View post execution
- **Evidence:** Runnable posted to view never executes in detached state
