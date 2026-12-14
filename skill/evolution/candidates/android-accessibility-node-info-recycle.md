# AccessibilityNodeInfo recycle
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[NodeInfo Recycle]**: Accessing node after recycle() throws exception -> Do not cache AccessibilityNodeInfo instances across events
- **Source Context:** Generic Android AccessibilityService
- **Evidence:** java.lang.IllegalStateException: Cannot perform this action on a recycled node
