# TextWatcher afterTextChanged infinite loop
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[TextWatcher Loop]**: Modifying text inside afterTextChanged triggers it again -> Remove listener before modifying, then re-add
- **Source Context:** Generic Android EditText TextWatcher
- **Evidence:** StackOverflowError due to infinite recursion in TextWatcher calls
