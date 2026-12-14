---
title: "PaperNotes CLI"
tagline: "Plain-text BibTeX and Markdown literature manager built for Git workflows."
status: "Maintained"
featured: false
order: 3
language: "TypeScript"
tags:
  - "BibTeX"
  - "Markdown"
  - "Productivity"
repo: "https://github.com/ziyulab/papernotes-cli"
---

## Overview

**PaperNotes CLI** fetches metadata from arXiv or Crossref, creates a structured Markdown reading note, and keeps a normalized `references.bib` file in sync inside your Git repository.

## Commands

```bash
# Import a paper from arXiv ID
pnotes add 2401.00001

# Search local notes by tag or venue
pnotes search --tag "kv-cache" --venue NeurIPS

# Verify all BibTeX keys have valid citations
pnotes check ./references.bib
```

## Design Principles

1. **Plain text first:** Every note is standard Markdown with YAML frontmatter.
2. **No proprietary database:** Works directly with ripgrep, Git, and any editor.
3. **Predictable citekeys:** Generates deterministic `<firstauthor><year><keyword>` keys.
