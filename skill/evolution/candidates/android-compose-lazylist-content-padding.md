# LazyList contentPadding
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[LazyList Padding]**: Standard padding modifier clips scrolling content -> Use the contentPadding parameter for padding that scrolls with content
- **Source Context:** Generic Android Compose LazyColumn
- **Evidence:** List items are cut off at the bottom of the screen during overscroll
