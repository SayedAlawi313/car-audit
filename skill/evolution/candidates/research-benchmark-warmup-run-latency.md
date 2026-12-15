# Candidate: System Benchmark Warm-Up Run Omission
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Running system performance benchmarks without initial warm-up iterations measures cold-cache initialization latency rather than steady-state throughput. Execute warm-up runs before recording benchmark latency statistics.
Source Context: Technical benchmark methodology and performance testing
Evidence: Benchmark results show 300 percent latency inflation because first cold-cache request was averaged into latency percentiles
