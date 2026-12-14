# AudioTrack `THREAD_PRIORITY_AUDIO` Buffer Underflow
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AudioTrack `THREAD_PRIORITY_AUDIO` Buffer Underflow]**: Running real-time `AudioTrack` synthesis or DSP on a standard `Thread` without `Process.setThreadPriority(Process.THREAD_PRIORITY_AUDIO)` causes clicks, pops, and buffer underflows during background GC or CPU contention -> Set `Process.setThreadPriority(Process.THREAD_PRIORITY_AUDIO)` at the start of the audio rendering thread.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
