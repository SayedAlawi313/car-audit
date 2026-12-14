# Parcelable CREATOR Field
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Parcelable CREATOR]**: Missing CREATOR static field crashes IPC -> Ensure class implements Parcelable and has a public static CREATOR field
- **Source Context:** Generic Android Parcelable implementation
- **Evidence:** android.os.BadParcelableException: Parcelable protocol requires a Parcelable.Creator object called CREATOR
