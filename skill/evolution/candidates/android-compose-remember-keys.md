# Compose remember Keys
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[remember Keys]**: Missing keys in remember block causes stale data -> Pass changing parameters as keys to remember(key1, key2)
- **Source Context:** Generic Android Compose State caching
- **Evidence:** UI shows old image URL data even after the input URL parameter changed
