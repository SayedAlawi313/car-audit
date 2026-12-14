# Room InvalidationTracker GC
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[InvalidationTracker GC]**: Room uses weak references for observers -> Maintain a strong reference to the InvalidationObserver in your component
- **Source Context:** Generic Android Room InvalidationTracker
- **Evidence:** Room table changes no longer trigger the observer after garbage collection
