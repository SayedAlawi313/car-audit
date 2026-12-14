# AppWidgetManager updateAppWidget Binder Limit
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[updateAppWidget Size]**: Passing huge RemoteViews throws Binder exception -> Scale down bitmaps and limit list items before updating widgets
- **Source Context:** Generic Android AppWidgetManager updates
- **Evidence:** android.os.TransactionTooLargeException updating home screen widget
