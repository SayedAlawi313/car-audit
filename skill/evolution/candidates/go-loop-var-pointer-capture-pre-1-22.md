# Candidate: Go Loop Variable Capture in Goroutines Before Go 1.22

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: In Go modules targeting `< 1.22`, taking `&v` or referencing a `for range` loop variable inside a goroutine or closure shares a single variable across iterations. Shadow `v := v` inside the loop body or set `go 1.22`+ in `go.mod`.
Source Context: Go backend fanning out concurrent worker goroutines over a slice
Evidence: Concurrent goroutines all observe the final slice element instead of each iteration's distinct value.
