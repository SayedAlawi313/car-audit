# Candidate: Multimodal Transit Static GTFS Feed Expiration Drift
Target: playbooks/physical-world/public-and-transit/commutes-and-multimodal-transit.md
Rule: Planning commuter transit routes using static GTFS schedules without parsing GTFS-RT delay updates causes missed bus-to-train transfers. Integrate real-time GTFS-RT delay feeds into route planning algorithms.
Source Context: Urban multimodal transit route planner
Evidence: Commuter misses connection because static transit app ignores 8-minute real-time bus delay
