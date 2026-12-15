# Candidate: FP16 Inference Overflows Into NaN Logits on Large Activations

Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Casting transformer inference to `float16` (max ~65,504) without `bfloat16` or dynamic loss/activation scaling overflows attention scores into `Inf`/`NaN` on outlier inputs. Prefer `bfloat16` on Ampere+ GPUs or fall back to `float32` for sensitive layers.
Source Context: GPU model-inference server running half-precision weights
Evidence: Long or out-of-distribution inputs produce `NaN` output probabilities under `fp16` while `bf16` remains stable.
