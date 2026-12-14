# WindowManager FLAG_SECURE Leak
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[FLAG_SECURE Leak]**: Custom ROMs or Multi-Window bypass FLAG_SECURE screenshots -> Implement DRM or MediaProjection restriction checks
- **Source Context:** Generic Android WindowManager security
- **Evidence:** Screenshots bypass FLAG_SECURE in split-screen on OEM devices
