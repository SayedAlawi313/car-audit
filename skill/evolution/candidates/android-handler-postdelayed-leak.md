# Handler postDelayed Activity Leak
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Handler Leak]**: Anonymous Runnable keeps Activity reference alive -> Remove callbacks (removeCallbacksAndMessages) in onDestroy
- **Source Context:** Generic Android Handler execution
- **Evidence:** LeakCanary detects Activity leak chained through Handler MessageQueue
