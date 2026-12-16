---
name: grill-me
description: Interview a person to sharpen a plan or design, then point to the repository's next planning step. Use when a person asks to be grilled, to plan a change by interview, or to grill an existing issue by its URL.
disable-model-invocation: true
---

# Grill me

<!-- Adapted from mattpocock/skills skills/productivity/grill-me/SKILL.md @ v1.3.1. MIT License, Copyright (c) 2026 Matt Pocock. -->

Run the `grilling` skill, passing it this skill's arguments: the kind of plan and an issue URL, when the person gave
either. `grilling` asks for the kind when none was given, seeds from the issue and ends with the next step for the
kind.

This skill writes and files nothing itself. If the person does not want an issue or a plan, stop at the shared
understanding.
