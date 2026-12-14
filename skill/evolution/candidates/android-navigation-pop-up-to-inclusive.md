# Navigation popUpToInclusive Backstack Null Pointer
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Navigation popUpToInclusive Null Target]**: Specifying popUpTo destination ID in NavOptions that does not exist in current graph navigation hierarchy throws IllegalArgumentException. -> Verify destination ID exists in NavGraph XML before referencing in popUpTo builder.
- **Source Context:** Jetpack Navigation backstack management
- **Evidence:** Runtime exception and validation trace for android-navigation-pop-up-to-inclusive
