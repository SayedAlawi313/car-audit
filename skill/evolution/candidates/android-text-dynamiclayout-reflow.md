# DynamicLayout reflow performance
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[DynamicLayout Performance]**: Very long Spannable updates stall UI thread -> Use PrecomputedText or paginate large editable text blocks
- **Source Context:** Generic Android DynamicLayout
- **Evidence:** Typing latency exceeds 100ms on a 50kb text document in an EditText
