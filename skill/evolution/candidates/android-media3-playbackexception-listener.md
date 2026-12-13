# Media3 Playback Error Handling via Player.Listener.onPlayerError(PlaybackException)

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Media3 Playback Error Handling via Player.Listener.onPlayerError(PlaybackException)]**: Ignoring `Player.Listener.onPlayerError(PlaybackException)` leaves the player stuck in `STATE_IDLE` without surfacing network (`2000` series), cleartext (`ERROR_CODE_IO_CLEARTEXT_NOT_PERMITTED`), or decoder (`4000` series) failures -> Implement `onPlayerError(error: PlaybackException)` on `Player.Listener`, branch on `error.errorCode`, and log `error.getErrorCodeName()`.
- **Source Context:** Generic Android Media3 PlaybackException error handling audit
- **Evidence:** Omitting `Player.Listener.onPlayerError(PlaybackException)` leaves Media3 stuck in `STATE_IDLE` without surfacing network, cleartext, or decoder errors
