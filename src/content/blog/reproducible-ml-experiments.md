---
title: "Designing Reproducible ML Experiments Without Heavy Frameworks"
description: "Practical habits for keeping research codebases clean, deterministic, and easy to revisit six months later."
date: 2026-04-18
category: "Engineering"
tags:
  - "PyTorch"
  - "Reproducibility"
  - "Workflow"
---

Most research codebases start clean and turn chaotic right before a conference deadline. Over the past few projects, I settled on a minimal set of conventions that keep experiments reproducible without adding heavy framework boilerplate.

## 1. Snapshot Config + Git Commit Together

Every run directory should record three tiny files automatically at startup:

- `config.yaml`: the exact resolved hyperparameters (after CLI overrides).
- `git.txt`: output of `git rev-parse HEAD` and `git status --short`.
- `env.txt`: Python, PyTorch, and CUDA versions.

```python
import subprocess, pathlib

def save_git_info(out_dir: pathlib.Path) -> None:
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    dirty = subprocess.check_output(["git", "status", "--short"], text=True)
    (out_dir / "git.txt").write_text(f"{commit}\n{dirty}")
```

## 2. Separate Raw Metrics from Plotting Scripts

Avoid coupling evaluation runs with matplotlib formatting. Always dump per-step or per-sample metrics to newline-delimited JSON (`metrics.jsonl`) or SQLite, and keep plotting scripts stateless and fast.

## 3. Make Seeds Explicit

Pass a single `seed` argument through a dedicated helper that initializes Python, NumPy, and PyTorch RNGs in one place. Even if full CUDA determinism is too slow for training, recording the seed catches unintended variance during evaluation.

> Good research hygiene is mostly about making the right thing the easiest thing to do under deadline pressure.
