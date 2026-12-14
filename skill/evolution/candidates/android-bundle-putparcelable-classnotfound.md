# Bundle putParcelable ClassNotFound
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[putParcelable ClassNotFound]**: System process lacks app classloader -> Set bundle.setClassLoader(App.class.getClassLoader()) before reading custom Parcelables
- **Source Context:** Generic Android Bundle IPC
- **Evidence:** android.os.BadParcelableException: ClassNotFoundException when unmarshalling
