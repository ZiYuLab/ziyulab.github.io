---
title: "TopoGrad: Geometry-Aware Regularization for Neural PDE Solvers"
authors:
  - "Ming Xu"
  - "Ziyu"
  - "Hao Liu"
venue: "ICLR 2026"
year: 2026
date: 2026-01-22
category: "Conference"
featured: true
tldr: "Incorporating discrete differential invariants into gradient regularization stabilizes long-horizon rollouts in neural surrogate PDE solvers."
abstract: "Neural operators accelerate partial differential equation (PDE) simulation by orders of magnitude, yet suffer from spectral drift during long autoregressive rollouts. We introduce TopoGrad, a geometry-aware regularizer that penalizes local curl and divergence inconsistencies over unstructured meshes. Evaluated on Navier-Stokes and shallow-water benchmarks, TopoGrad reduces 50-step rollout error by 38% while adding less than 6% training overhead."
tags:
  - "Scientific ML"
  - "Neural Operators"
  - "PDE"
links:
  pdf: "https://arxiv.org/pdf/0000.00002"
  arxiv: "https://arxiv.org/abs/0000.00002"
  code: "https://github.com/ziyulab/topograd"
bibtex: |
  @inproceedings{xu2026topograd,
    title     = {TopoGrad: Geometry-Aware Regularization for Neural PDE Solvers},
    author    = {Xu, Ming and Ziyu and Liu, Hao},
    booktitle = {International Conference on Learning Representations (ICLR)},
    year      = {2026}
  }
---

## Overview

Autoregressive neural surrogates often match one-step targets accurately while accumulating high-frequency drift over extended horizons. TopoGrad introduces an inexpensive mesh-local operator constraint that respects underlying conservation geometry.

## Highlights

- **Mesh-Agnostic Formulation:** Operates directly on k-NN graphs or finite-element meshes without requiring regular Cartesian grids.
- **Low Overhead:** Adds under 6% wall-clock cost per training epoch and zero inference latency.
- **Strong Generalization:** Improves zero-shot resolution transfer across 2x and 4x finer spatial discretizations.
