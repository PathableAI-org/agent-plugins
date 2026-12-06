---
name: grill-with-docs
description: Interview a person to sharpen a plan or design while settling its terms and decisions in their owning documents. Use when a plan depends on naming or on decisions that should be recorded.
disable-model-invocation: true
---

# Grill with docs

<!-- Adapted from mattpocock/skills skills/engineering/grill-with-docs/SKILL.md @ v1.3.1. MIT License, Copyright (c) 2026 Matt Pocock. -->

Run the `grilling` and `domain-modeling` skills together: grill in rounds, and as terms and decisions settle, follow
`domain-modeling` to check them against their owners and record or propose them.

Terms land in the root `GLOSSARY.md`. Decisions land in the document that owns their topic, as the planning file's
`## Decisions` section assigns it. Create no ADR directory unless that section names one.

When grilling ends with a shared understanding, point the person onward as the `grill-me` skill does.
