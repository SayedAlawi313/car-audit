# MaterialDatePicker Builder Theme
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Builder Theme]**: Requires MaterialComponents theme context -> Set setTheme() explicitly if Activity uses AppCompat theme
- **Source Context:** Generic Android MaterialDatePicker initialization
- **Evidence:** java.lang.IllegalArgumentException: The style on this component requires your app theme to be Theme.MaterialComponents
