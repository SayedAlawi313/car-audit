# Fragment viewLifecycleOwner LiveData
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[viewLifecycleOwner Leak]**: Passing 'this' (Fragment) to LiveData observe leaks observers on detached views -> Always pass viewLifecycleOwner to observers in onCreateView/onViewCreated
- **Source Context:** Generic Android Fragment LiveData observation
- **Evidence:** LiveData observers fire multiple times for the same event after Fragment backstack navigation
