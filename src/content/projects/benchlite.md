---
title: "BenchLite"
tagline: "Lightweight, reproducible evaluation harness and report generator for ML experiments."
status: "Active"
featured: true
order: 1
language: "Python"
tags:
  - "Evaluation"
  - "CLI"
  - "Reproducibility"
repo: "https://github.com/ziyulab/benchlite"
demo: "https://ziyulab.github.io/projects/benchlite"
---

## Overview

**BenchLite** is a zero-daemon Python toolkit for defining deterministic model evaluations, caching intermediate outputs in SQLite, and exporting clean Markdown/LaTeX tables ready for papers.

## Installation

```bash
pip install benchlite
# or install from source
git clone https://github.com/ziyulab/benchlite.git
cd benchlite && pip install -e .
```

## Quickstart

Define a minimal benchmark configuration in `bench.yaml`:

```yaml
name: retrieval-128k
seed: 42
dataset: ./data/needle.jsonl
metrics:
  - exact_match
  - latency_p95
```

Run an evaluation and export a LaTeX table:

```bash
benchlite run bench.yaml --model my-checkpoint --cache ./runs.db
benchlite report ./runs.db --format latex > table1.tex
```

## Architecture

- **Task Runner:** Deterministic batching with automatic retry and hash-keyed result caching.
- **Verifier Registry:** Pure Python functions for exact match, numeric tolerance, or AST-based code checks.
- **Exporters:** Built-in Markdown, CSV, and booktabs LaTeX table formatters.
