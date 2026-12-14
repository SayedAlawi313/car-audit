# Parcelable CREATOR Field
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Parcelable CREATOR]**: Missing CREATOR static field crashes IPC -> Ensure class implements Parcelable and has a public static CREATOR field
- **Source Context:** Generic Android Parcelable implementation
- **Evidence:** android.os.BadParcelableException: Parcelable protocol requires a Parcelable.Creator object called CREATOR
