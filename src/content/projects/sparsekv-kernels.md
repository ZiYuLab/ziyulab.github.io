---
title: "SparseKV Kernels"
tagline: "Fused Triton kernels for entropy-guided KV-cache compression in PyTorch."
status: "Active"
featured: true
order: 2
language: "Python / Triton"
tags:
  - "Triton"
  - "CUDA"
  - "Attention"
repo: "https://github.com/ziyulab/sparsekv"
paperSlug: "sparsekv-2026"
---

## Overview

Reference implementation and fused GPU kernels for **SparseKV** (NeurIPS 2026). Designed to drop cleanly into Hugging Face `transformers` attention layers with minimal glue code.

## Requirements

- Python 3.10+
- PyTorch 2.4+
- Triton 3.0+
- CUDA 12.1+ (Ampere / Hopper recommended)

## Usage

```python
import torch
from sparsekv import patch_attention, SparseKVConfig

config = SparseKVConfig(budget_ratio=0.25, residual_rank=8)
model = patch_attention(model, config)

with torch.inference_mode():
    output = model.generate(**inputs, max_new_tokens=512)
```

## Documentation Notes

- `budget_ratio`: Fraction of historical KV entries kept per layer on average.
- `residual_rank`: Rank of the low-rank anchor vectors that summarize evicted tokens.
- `min_sink_tokens`: Number of initial attention-sink tokens always retained verbatim (default: `16`).
