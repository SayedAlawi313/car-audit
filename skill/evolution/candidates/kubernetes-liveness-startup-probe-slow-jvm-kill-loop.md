# Candidate: Slow-Starting Container Killed by livenessProbe Without startupProbe

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Configuring a tight `livenessProbe` on a JVM or ML container that takes 45+ seconds to initialize causes kubelet to kill and restart the pod in a `CrashLoopBackOff` before it ever becomes ready. Add a `startupProbe` with sufficient `failureThreshold` to guard initialization.
Source Context: Kubernetes deployment for slow-booting application containers
Evidence: Pods repeatedly restart at 30 seconds despite healthy startup progress because `livenessProbe` fires too early.
