# NetworkSecurityConfig Cleartext Globally
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[NetworkSecurityConfig Cleartext]**: cleartextTrafficPermitted=true globally bypasses HTTPS -> Restrict cleartext to specific debug domains or localhost only
- **Source Context:** Generic Android Security Network
- **Evidence:** App allows unencrypted HTTP requests to all external domains
