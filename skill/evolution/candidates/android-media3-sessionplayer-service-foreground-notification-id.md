# Media3 MediaSessionService Notification ID Reuse Collision
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Media3 MediaSessionService Notification ID Reuse Collision]**: Re-using hardcoded integer notification IDs across distinct MediaSessionService instances -> Assign unique notification ID constants to each MediaNotificationProvider implementation to prevent playback notification dismissal conflicts.
- **Source Context:** Generic Android Media3 session notification provider audit
- **Evidence:** Reusing notification IDs across separate media session services causes active system media notifications to overwrite or dismiss each other.
