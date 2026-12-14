# Bundle putSerializable Performance
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[putSerializable Performance]**: Java Serialization is slow and bloated -> Implement Parcelable or use Kotlin @Parcelize for bundle data
- **Source Context:** Generic Android Bundle Serialization
- **Evidence:** Significant intent delivery latency due to Serializable reflection overhead
