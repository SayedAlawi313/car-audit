# PackageInstaller.Session Open Stream Commit Failure and Orphaned Sessions

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[PackageInstaller.Session Open Stream Commit Failure and Orphaned Sessions]**: Calling `PackageInstaller.Session.commit()` while write streams (`openWrite`) are still open throws an exception, while failing without calling `session.abandon()` leaves orphaned staging sessions consuming storage -> Close all `OutputStream`s before `session.commit()`, call `session.abandon()` in `catch`, and `session.close()` in `finally`.
- **Source Context:** Generic Android PackageInstaller.Session runtime audit
- **Evidence:** Calling `PackageInstaller.Session.commit()` with open `openWrite` streams fails, and omitting `session.abandon()` on error leaks staging storage
