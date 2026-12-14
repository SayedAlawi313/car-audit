# Hilt AssistedInject Factory Missing Binding
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Hilt AssistedInject Factory Missing Binding]**: Using @AssistedInject without providing a corresponding @AssistedFactory interface causes Dagger compilation failure at build time. -> Declare an inner or companion interface annotated with @AssistedFactory returning the target ViewModel class.
- **Source Context:** Hilt dependency injection
- **Evidence:** Runtime exception and validation trace for android-hilt-assisted-inject
