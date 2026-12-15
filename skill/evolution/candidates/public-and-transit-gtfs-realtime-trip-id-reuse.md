# Candidate: GTFS Realtime Trip ID Reuse
Target: skill/playbooks/physical-world/public-and-transit/commutes-and-multimodal-transit.md
Rule: Pair GTFS-realtime trip_id updates with start_date parameters to prevent vehicle tracking collision on recurring daily schedules.
Source Context: Public transit route tracking engine
Evidence: Realtime vehicle position updates for today overwrite active vehicle status of yesterday late-running trips sharing trip_id.
