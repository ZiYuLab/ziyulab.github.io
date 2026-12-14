---
title: "A Short Checklist Before Optimizing Any GPU Kernel"
description: "Five quick profiling checks to verify whether your workload is actually compute-bound, memory-bound, or launch-bound."
date: 2025-11-03
category: "Guide"
tags:
  - "GPU"
  - "Triton"
  - "Profiling"
---

Before rewriting an operation in Triton or CUDA, spend ten minutes checking where time actually goes. More than half of the slowdowns I have investigated turned out to be host overhead or unnecessary tensor copies rather than kernel math.

## The 5-Step Checklist

1. **Eliminate unintended CPU-GPU syncs:** Calls like `.item()`, `print(tensor)`, or dynamic Python branching on GPU tensors stall the CUDA stream.
2. **Measure arithmetic intensity:** Estimate FLOPs divided by bytes moved from HBM. Low intensity means fusing memory-bound ops beats tuning matmul tiling.
3. **Check kernel launch gaps:** In PyTorch Profiler or Nsight Systems, large white gaps between short kernels point to Python dispatch overhead (`torch.compile` or CUDA Graphs often fix this faster than custom kernels).
4. **Verify tensor contiguity and dtype:** Silent `float32` upcasts or non-contiguous `.transpose()` calls before reduction kernels can quietly double memory traffic.
5. **Benchmark against a roof-line baseline:** Always compare your kernel's achieved GB/s against peak HBM bandwidth so you know when to stop optimizing.
