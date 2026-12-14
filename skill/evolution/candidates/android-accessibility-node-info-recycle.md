# AccessibilityNodeInfo recycle
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[NodeInfo Recycle]**: Accessing node after recycle() throws exception -> Do not cache AccessibilityNodeInfo instances across events
- **Source Context:** Generic Android AccessibilityService
- **Evidence:** java.lang.IllegalStateException: Cannot perform this action on a recycled node
