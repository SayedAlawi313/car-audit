# Handler postDelayed Activity Leak
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Handler Leak]**: Anonymous Runnable keeps Activity reference alive -> Remove callbacks (removeCallbacksAndMessages) in onDestroy
- **Source Context:** Generic Android Handler execution
- **Evidence:** LeakCanary detects Activity leak chained through Handler MessageQueue
