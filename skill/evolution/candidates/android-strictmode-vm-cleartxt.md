# StrictMode VmPolicy detectCleartextNetwork
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[StrictMode Cleartext]**: detectCleartextNetwork triggers on 3rd party SDK analytics -> Wrap SDK init in StrictMode.ThreadPolicy permit overrides if unavoidable
- **Source Context:** Generic Android StrictMode policies
- **Evidence:** App crashes in debug build due to cleartext penalty on analytics SDK network call
