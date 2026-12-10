---
id: technology/software/backend/media-and-binary-pipelines
pillar: technology
subdomain: software
tags: [ffmpeg, media, transcoding, binary-pipelines, subprocess]
file_types: ["*.py", "*.sh", "*.go", "*.rs", "*.ts", "*.js", "*.c", "*.cpp"]
---
# Domain Playbook: Media & Binary Pipelines

*Covers: FFmpeg/GStreamer transcoding, image/audio/video processing, binary/subprocess wrappers, streaming chunking, codec/container validation, and temp-disk cleanup.*

## Map
- **Input & Container Boundary**: Magic-byte verification, `ffprobe` stream metadata inspection, resolution/duration/bitrate caps, and untrusted-file sandboxing.
- **Transcode & Subprocess Graph**: CLI/wrapper invocation (`ffmpeg`, `imagemagick`, `sox`), pipe/stdio buffering, GPU/CPU thread budgets, and timeout limits.
- **Storage & Temp Lifecycle**: Scratch directory isolation, atomic output promotion, and guaranteed cleanup on failure/cancellation.
- **Output & Delivery**: Seekable moov-atom placement (`+faststart`), HLS/DASH segment alignment, checksums, and EXIF/metadata stripping.

## Simulate
- **Malformed & Polyglot Media Probe**: Feed a 0-byte file, truncated MP4, SVG-with-script disguised as `.png`, and a 10,000x10,000 pixel decompression bomb; pipeline must reject via magic bytes / `ffprobe` limits before decoding full frames into RAM.
- **Subprocess Timeout & Pipe Deadlock**: Transcode a corrupted/looping stream with `stderr` verbose logging; verify wrapper drains `stderr` asynchronously (avoiding 64KB OS pipe deadlock) and kills the process tree (`SIGKILL` group) on timeout.
- **Disk & Temp Exhaustion Trace**: Cancel or fail 50 consecutive 500MB transcode jobs mid-flight; confirm `finally` / `defer` removes `.tmp` scratch directories so `/tmp` does not fill to 100%.
- **Stream Codec & VFR Drift Check**: Process a variable-frame-rate (VFR) mobile video and an audio-only `.mp4`; verify audio/video sync (`-vsync` / explicit PTS) and graceful handling when expected audio or video track is absent.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| `shell=True` with user filenames | Filename contains `;`, `$()`, or spaces | Command injection or broken transcode on spaces/quotes |
| Synchronous `stdout`/`stderr` read | `ffmpeg` fills 64KB `stderr` pipe buffer | Child process and parent wrapper deadlock indefinitely |
| Trusting file extension over magic bytes | `.jpg` is actually an HTML/SVG or 4K video | Decoder crash, SSRF/XSS in image proxy, or OOM |
| Unbounded pixel/duration decode | 50MP decompression bomb or 10-hour upload | Worker OOM-killed mid-batch, taking down co-located jobs |
| Orphaned `/tmp` scratch files | Job times out or raises exception mid-encode | Node disk hits 100%, failing all subsequent pods/workers |
| Missing `+faststart` on MP4 | `moov` atom stays at end of file | Browser players must download entire video before playback starts |

## Edge Cases
- **Odd dimensions on YUV420p**: `libx264` with `yuv420p` fails on odd width/height (`1081x720`); scale filters must round to even (`trunc(iw/2)*2`).
- **EXIF orientation & GPS PII**: Raw phone photos/videos carry rotation tags and GPS coordinates; strip privacy metadata after baking orientation into pixels.
- **Zombie child processes**: Killing parent Python/Node worker leaves orphaned `ffmpeg` consuming 100% CPU unless spawned in its own process group (`start_new_session=True`).
- **Symlink & path traversal in archive/playlist**: `.m3u8` / `.concat` playlists referencing `/etc/passwd` or `http://169.254.169.254` trigger arbitrary file read/SSRF (`-safe 1` required).

## Personas
- **Decompression Bomb Uploader**: Sends a 200KB PNG/ZIP that expands to 8GB of raw RGBA bitmap in memory.
- **Pipe-Buffer Deadlocker**: Triggers verbose FFmpeg warnings on a 10-minute clip to fill the OS pipe and hang `subprocess.Popen.wait()`.
- **Filename Injection Attacker**: Uploads `clip$(id).mp4` or `a;rm -rf /;.wav` to break unquoted shell wrappers.
- **Disk-Full Survivor**: Kills workers mid-transcode to expose leaked multi-gigabyte temp files in `/tmp`.

## Line-Level & Implementation Checks
- **No `shell=True` & explicit argument lists**: Verify `subprocess.run(["ffmpeg", ...], shell=False, timeout=...)` / `execFile` passes an argument array with `--` or explicit `-i` path separation, never string-interpolated shell commands.
- **Process-group cleanup & temp `finally`**: Confirm temp dirs use `tempfile.TemporaryDirectory()` (or `try...finally` `rm -rf`) and timeouts kill the entire process group (`os.killpg` / `SIGTERM` -> `SIGKILL`).
- **Safe `ffprobe` / pixel caps before decode**: Check wrappers enforce `-max_muxing_queue_size`, pixel/duration bounds (`PIL.Image.MAX_IMAGE_PIXELS`), and `ffprobe` stream validation before full transcode.
- **Playlist/concat `-safe 1` & protocol allowlist**: Verify FFmpeg concat/HLS inputs set `-safe 1` and `-protocol_whitelist file,pipe` (blocking `http`/`concat` SSRF).

## Verification Commands
- `pytest -q tests/media/` / `npm test` — runs magic-byte rejection, temp-cleanup-on-failure, and timeout-kill tests.
- `shellcheck scripts/*.sh` / `ruff check .` — catches unquoted shell variables, `shell=True` calls, and unclosed file handles.
- `ffprobe -v error -show_format -show_streams output.mp4` — verifies valid container, codec, and stream metadata on sample outputs.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
