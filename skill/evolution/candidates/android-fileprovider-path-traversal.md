# FileProvider Path Traversal
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[FileProvider Traversal]**: Exposing root path (root-path) in XML allows arbitrary file read -> Use scoped paths (files-path, cache-path) for FileProvider
- **Source Context:** Generic Android FileProvider security
- **Evidence:** Security audit flags root-path configuration exposing internal app sandboxed files
