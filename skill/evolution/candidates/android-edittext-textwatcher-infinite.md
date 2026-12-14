# TextWatcher afterTextChanged infinite loop
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[TextWatcher Loop]**: Modifying text inside afterTextChanged triggers it again -> Remove listener before modifying, then re-add
- **Source Context:** Generic Android EditText TextWatcher
- **Evidence:** StackOverflowError due to infinite recursion in TextWatcher calls
