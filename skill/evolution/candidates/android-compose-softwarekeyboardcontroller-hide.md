# Compose SoftwareKeyboardController Hide
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[SoftwareKeyboardController Hide]**: Calling hide() after composition is disposed throws -> Cache controller and check attachment or use WindowInsetsControllerCompat
- **Source Context:** Generic Android Compose IME Management
- **Evidence:** Keyboard hide request fails during fast navigation transitions
