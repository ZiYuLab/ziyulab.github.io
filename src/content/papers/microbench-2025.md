---
title: "MicroBench: Diagnosing Bottlenecks in Structured Reasoning Agents"
authors:
  - "Ziyu"
  - "Yue Wang"
venue: "arXiv Preprint"
year: 2025
date: 2025-08-10
category: "Preprint"
featured: false
tldr: "A controlled diagnostic suite separating planning, tool-selection, and verification errors in multi-step reasoning pipelines."
abstract: "Aggregate accuracy numbers on agentic benchmarks conflate distinct failure modes such as planning depth, state tracking, and tool invocation syntax. We present MicroBench, a lightweight diagnostic benchmark with 1,200 programmatically verifiable tasks designed to isolate each stage of structured reasoning."
tags:
  - "Benchmarks"
  - "Reasoning"
  - "Evaluation"
links:
  arxiv: "https://arxiv.org/abs/0000.00003"
  code: "https://github.com/ziyulab/microbench"
bibtex: |
  @article{ziyu2025microbench,
    title   = {MicroBench: Diagnosing Bottlenecks in Structured Reasoning Agents},
    author  = {Ziyu and Wang, Yue},
    journal = {arXiv preprint arXiv:0000.00003},
    year    = {2025}
  }
---

## Motivation

Standard leaderboard scores rarely tell researchers *why* a reasoning system failed. MicroBench decomposes tasks into orthogonal micro-skills with deterministic verifiers.

## Task Categories

- **State Tracking:** Multi-turn variable updates under distraction.
- **Constraint Satisfaction:** Verifiable scheduling and routing puzzles.
- **Recovery:** Detecting and correcting noisy intermediate tool outputs.
