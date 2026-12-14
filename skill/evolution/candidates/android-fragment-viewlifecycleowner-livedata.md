# Fragment viewLifecycleOwner LiveData
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[viewLifecycleOwner Leak]**: Passing 'this' (Fragment) to LiveData observe leaks observers on detached views -> Always pass viewLifecycleOwner to observers in onCreateView/onViewCreated
- **Source Context:** Generic Android Fragment LiveData observation
- **Evidence:** LiveData observers fire multiple times for the same event after Fragment backstack navigation
