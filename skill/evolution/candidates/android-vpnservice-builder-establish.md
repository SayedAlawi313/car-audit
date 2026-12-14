# VpnService Builder establish null
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[VpnService establish]**: establish() returns null if VPN preparation was revoked -> Handle null ParcelFileDescriptor to avoid NPE
- **Source Context:** Generic Android VpnService initialization
- **Evidence:** java.lang.NullPointerException: Attempt to invoke virtual method on a null object reference from VpnService.Builder.establish
