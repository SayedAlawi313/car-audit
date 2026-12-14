# Toast makeText Background Thread
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[makeText Background]**: Toast needs a Looper -> Wrap Toast.makeText() in runOnUiThread or a Main dispatcher
- **Source Context:** Generic Android Toast execution
- **Evidence:** java.lang.RuntimeException: Can't create handler inside thread that has not called Looper.prepare()
