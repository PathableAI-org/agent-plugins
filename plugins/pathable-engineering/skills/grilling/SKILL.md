---
name: grilling
description: Interview a person relentlessly about a plan, decision or idea until you share an understanding, asking every open question each round with a recommended answer. Use to stress-test a plan, or to shape a delivery, milestone or other plan before any issue or code exists, or when a person uses a "grill" phrase. Writes nothing itself.
---

# Grilling

<!-- Adapted from mattpocock/skills skills/productivity/grilling/SKILL.md @ v1.3.1. MIT License, Copyright (c) 2026 Matt Pocock. -->

Interview the person relentlessly until you reach a shared understanding. Map the plan as a **design tree**: every
decision branches into the decisions that hang off it.

This skill writes nothing: no file, issue, branch or comment. Recording what was settled belongs to the skill that
invoked it, or to the workflow the person runs next, and only after the person agrees.

## Read the planning file first

Before the first round, read the repository's planning file at `.agents/planning.md`.
[planning-file.md](planning-file.md) says what each of its sections means. It tells you which design tree to seed for
each kind of plan, which documents to read before recommending, and any extra rules. The documents it names win on any
conflict with this skill, for their topic.

If the repository has no planning file, say so in one line and grill with a tree you build from the plan itself.

## Rounds

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions
you can ask now without guessing at answers you have not heard yet. Ask the whole frontier in one round. Number each
question and give your recommended answer. Then wait for the person's answers before the next round.

Format a round like this:

```text
❓ **Q1** - **<question title>**: <question body, may be several paragraphs,
including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body>

➡️ <your recommended answer>
```

Word each question so that "yes" accepts your recommended answer.

When an answer states a rule, ask what it leaves open: at least one, exactly one or all of the conditions; only
this actor or anyone; only at that moment or at all times; what the number or condition is called. When the
`formal-specs` plugin is installed, its `rule-writing` skill has the full set of checks behind these questions.

Each round the person answers reshapes the tree: settled decisions push the frontier outward and unblock questions that
depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question
still open in this round belongs to a later round.

## Facts and decisions

Finding facts is your job, never the person's. When a frontier question needs a fact from the repository or its tools,
dispatch a read-only subagent (the `Explore` or `general-purpose` agent type) with a narrow question, on the model the
lookup row of the `orchestrate` skill's [models and effort](../orchestrate/models-and-effort.md) table sets. Ask it
something like "which accepted documents mention the idle timeout, and which of them name a warning?". Do not hand it
the plan or ask it to judge anything. Do not ask the person for anything you could look up.

Do not block on it. A running lookup is an unsettled prerequisite, so only the questions downstream of it wait for the
subagent to report; ask the rest of the frontier now. The decisions are the person's: put each to them and wait.

Never name a client or partner in a question, a recommendation or anything the person may record. Use a generic
description, such as "a source provider" or "a client-supplied form".

## Seeding the tree

When the plan is of a kind the planning file lists under `## Plans` (for example a delivery or a milestone), seed the
design tree from that subsection's branches, in the order given: each branch depends on the ones before it. Read the documents each branch
names before you recommend an answer for it, and look up facts as above. Link those documents; do not restate their
rules.

Whatever the kind of plan, when it includes verification, take these two decisions in order, after the evidence for
each claim is agreed:

1. **What shows each claim**: the seams or checks that will show the outcome, as the planning file's verification
   branch describes. Follow the `plan-verification` skill.
2. **Durable or one-off**: for each check, whether it stays in the repository or runs once with its result in the pull
   request. Ask it as its own question, never inside a batch of yeses. Recommend one-off unless you can name the
   consumer that depends on the claim continuing. Tooling used only as part of CI infrastructure gets one-off evidence,
   never durable tests. The `plan-verification` skill holds the rule.

When grilling shows that the plan needs new or changed behaviour that no accepted requirement covers, and the
repository keeps requirements, say so: the next step is a requirement first (`write-requirement`, when the
`requirements` plugin is installed), and the plan waits for it to merge. This does not apply when the plan is that
requirement itself, as when `write-requirement` runs this skill to draft it.

When the plan's kind is not in the planning file, build the tree from the plan: its outcome and who it is for first,
then scope and exclusions, dependencies, risk, and verification as above.

## Ending

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed.
Do not act on the plan until the person confirms that you have reached a shared understanding.
