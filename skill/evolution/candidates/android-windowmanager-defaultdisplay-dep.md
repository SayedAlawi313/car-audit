# WindowManager getDefaultDisplay Deprecated
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getDefaultDisplay Deprecated]**: Fails on multi-display/foldables -> Migrate to Context.getDisplay()
- **Source Context:** Generic Android WindowManager display info
- **Evidence:** Screen dimensions are incorrect when app is moved to secondary screen
