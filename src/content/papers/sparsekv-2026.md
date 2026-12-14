---
title: "SparseKV: Adaptive Memory Compression for Long-Context Inference"
authors:
  - "Ziyu"
  - "Lin Chen"
  - "Wei Zhang"
venue: "NeurIPS 2026"
year: 2026
date: 2026-10-15
category: "Conference"
featured: true
award: "Spotlight"
tldr: "A lightweight, training-free KV-cache compression framework that preserves retrieval accuracy at 128K context while reducing memory footprint by 4.2x."
abstract: "Long-context transformer inference is heavily bottlenecked by key-value (KV) cache memory growth. Existing eviction methods rely on static attention-score heuristics that degrade sharply on multi-hop retrieval tasks. We propose SparseKV, an adaptive compression scheme that allocates per-head memory budgets dynamically using low-cost entropy estimates and merges evicted keys into low-rank residual anchors. Across 128K-token benchmarks, SparseKV cuts KV memory by 4.2x and improves decoding throughput by 2.6x with less than 0.4% accuracy drop."
tags:
  - "LLM Inference"
  - "KV Cache"
  - "Systems"
links:
  pdf: "https://arxiv.org/pdf/0000.00001"
  arxiv: "https://arxiv.org/abs/0000.00001"
  code: "https://github.com/ziyulab/sparsekv"
  slides: "https://ziyulab.github.io"
bibtex: |
  @inproceedings{ziyu2026sparsekv,
    title     = {SparseKV: Adaptive Memory Compression for Long-Context Inference},
    author    = {Ziyu and Chen, Lin and Zhang, Wei},
    booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
    year      = {2026}
  }
---

## Key Contributions

1. **Entropy-Guided Budget Allocation:** Instead of assigning uniform KV cache capacity to all attention heads, SparseKV tracks a lightweight running entropy estimate per head during prefill and allocates budget proportionally.
2. **Low-Rank Residual Anchors:** Evicted token keys are folded into compact residual summary vectors rather than discarded outright, preventing silent collapse on needle-in-a-haystack queries.
3. **Drop-In Triton Kernels:** Implemented as fused Triton kernels compatible with standard PyTorch inference stacks without model fine-tuning.

## Main Results

| Method | Context | KV Memory | Throughput | Retrieval Acc. |
| --- | --- | --- | --- | --- |
| Full Attention | 128K | 100% | 1.0x | 94.8% |
| Static Eviction | 128K | 25% | 2.1x | 88.2% |
| **SparseKV (Ours)** | **128K** | **23.8%** | **2.6x** | **94.5%** |

## Quick Reproduction

```bash
pip install sparsekv
python -m sparsekv.eval --model meta-llama/Meta-Llama-3-8B --context 131072 --budget 0.25
```

> This is sample paper page content. Replace the metadata, links, and markdown sections with your own publication details.
