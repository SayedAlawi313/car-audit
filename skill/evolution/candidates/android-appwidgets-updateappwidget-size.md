# AppWidgetManager updateAppWidget Binder Limit
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[updateAppWidget Size]**: Passing huge RemoteViews throws Binder exception -> Scale down bitmaps and limit list items before updating widgets
- **Source Context:** Generic Android AppWidgetManager updates
- **Evidence:** android.os.TransactionTooLargeException updating home screen widget
