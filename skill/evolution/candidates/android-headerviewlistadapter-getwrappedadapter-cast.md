# HeaderViewListAdapter getWrappedAdapter Cast
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getWrappedAdapter Cast]**: Adding headers wraps the adapter -> Cast getWrappedAdapter() instead of the ListView's adapter directly
- **Source Context:** Generic Android HeaderViewListAdapter unwrapping
- **Evidence:** java.lang.ClassCastException: android.widget.HeaderViewListAdapter cannot be cast to com.example.MyAdapter
