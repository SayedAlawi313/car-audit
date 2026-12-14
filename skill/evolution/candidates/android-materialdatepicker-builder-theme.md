# MaterialDatePicker Builder Theme
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Builder Theme]**: Requires MaterialComponents theme context -> Set setTheme() explicitly if Activity uses AppCompat theme
- **Source Context:** Generic Android MaterialDatePicker initialization
- **Evidence:** java.lang.IllegalArgumentException: The style on this component requires your app theme to be Theme.MaterialComponents
