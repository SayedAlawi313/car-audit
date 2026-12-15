# Candidate: Go Context Cancellation Propagation Loss in Worker Pools

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Spawning worker goroutines without listening to `ctx.Done()` channels leaks background routines when parent HTTP requests cancel -> Pass `context.Context` to all worker loops.
Source Context: Go concurrency and resource management audit
Evidence: Goroutine leak and memory growth observed during aborted client connections.
