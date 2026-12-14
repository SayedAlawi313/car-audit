# ContentProvider openFile Mode Security
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[openFile Mode]**: Opening read-only asset with 'rw' mode throws SecurityException -> Parse mode string and return read-only ParcelFileDescriptor for 'r'
- **Source Context:** Generic Android ContentProvider file sharing
- **Evidence:** java.lang.SecurityException: Mode rw not supported for read-only asset
