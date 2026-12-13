# View.post on Detached View
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[View.post Detached]**: Runnable fails to execute if view is detached -> Check isAttachedToWindow before posting or use Handler
- **Source Context:** Generic Android View post execution
- **Evidence:** Runnable posted to view never executes in detached state
