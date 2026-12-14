# RemoteMediator endOfPaginationReached
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[RemoteMediator End]**: Returning false on empty network result causes infinite loops -> Set endOfPaginationReached = true if returned list is empty
- **Source Context:** Generic Android Paging3 RemoteMediator
- **Evidence:** App continuously polls API endpoint for page 5 after reaching the end
