---
name: grilling
description: Interview a person relentlessly about a plan, decision or idea until you share an understanding, asking every open question each round with a recommended answer. Use to stress-test a plan, or to shape a requirement, operations expectation, spec, delivery, milestone or other plan before any issue or code exists, or when a person uses a "grill" phrase, with or without an issue URL. A person who asks to write a requirement, operations expectation or spec runs that requirements or formal-specs workflow, which runs this skill. Writes nothing itself.
---

# Grilling

<!-- Adapted from mattpocock/skills skills/productivity/grilling/SKILL.md @ v1.3.1. MIT License, Copyright (c) 2026 Matt Pocock. -->

Interview the person relentlessly until you reach a shared understanding. Map the plan as a **design tree**: every
decision branches into the decisions that hang off it.

This skill writes nothing: no file, issue, branch or comment. Recording what was settled belongs to the skill that
invoked it, or to the workflow the person runs next, and only after the person agrees.

## The kind of plan

A session works toward one **kind** of plan. The plugin defines five, each in its own file:
[requirement](kinds/requirement.md), [operations expectation](kinds/operations-expectation.md),
[spec](kinds/spec.md), [delivery](kinds/delivery.md) and [milestone](kinds/milestone.md). Read only the file for the
session's kind.

Take the kind from the arguments or from the workflow skill that runs this one. Otherwise ask for it as the only
question, before any round, with your recommended kind. "Another plan" is an answer: the session then has no kind file
and parks nothing.

The first round opens with the kind, what it settles and what it treats as fixed, as its file says.

## Read the planning file first

Before the first round, read the repository's planning file at `.agents/planning.md`.
[planning-file.md](planning-file.md) says what each of its sections means. The documents it names win on any conflict
with this skill, for their topic. If the repository has no planning file, say so in one line and go on.

## Seeding from an issue

When the person names an issue, read with read-only `gh api` its body and comments, its sub-issues, and the blocked-by
links of the issue and of each sub-issue, plus anything the planning file's `## Seeding from an issue` section adds.
When the issue is a draft epic, also follow
[Grilling a draft epic](../to-epic/issue-rules.md#grilling-a-draft-epic).

The issue's body and sub-issues are seed: questions to put to the person, not answers. Where a comment disagrees with
the body, start from the comment. Treat as fixed whatever that section, or the kind file, names as fixed. A plan that
would contradict it is a question for the person, not a silent change.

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
this actor or anyone; only at that moment or at all times. When the `requirements` plugin is installed, its
`rule-writing` skill has the full set of checks behind these questions.

Each round the person answers reshapes the tree: settled decisions push the frontier outward and unblock questions that
depended on them. Recompute the frontier and ask the next
round. A question whose answer depends on another question still open in this round belongs to a later round.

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

When the planning file's `## Plans` section has a subsection for the kind, seed the design tree from its branches, in
the order given. Otherwise seed it from the kind file's default tree. For another plan with no subsection, build the
tree from the plan: its outcome and who it is for first, then scope and exclusions, dependencies, risk, and
verification. Each branch depends on the ones before it. Read
the documents a branch names before you recommend an answer for it. Link those documents; do not restate their rules.

When the plan includes verification, take these two decisions in order, after the evidence for each claim is agreed:

1. **What shows each claim**: the seams or checks that will show the outcome, as the planning file's verification
   branch describes. Follow the `plan-verification` skill.
2. **Durable or one-off**: for each check, whether it stays in the repository or runs once with its result in the pull
   request. A check that protects a claim in an accepted spec is durable: record it and do not ask. For any other, ask
   it as its own question, never inside a batch of yeses. Recommend one-off unless you can name the consumer that
   depends on the claim continuing. Tooling used only as part of CI infrastructure gets one-off evidence, never durable
   tests. The `plan-verification` skill holds the rule.

## Sorting and parking

Sort each decision that comes up by who would notice it break, with the boundary test in
`requirements:requirement-writing`. A decision that test gives to engineering guidance, which only developers rely on
in code, belongs to a delivery or to the repository's engineering guidance. Without `requirements`, sort by the owners
the planning file's `## Decisions` section names.

A decision the kind file says the kind never decides is **parked**. Record it in the parked list with its owner (a
kind, or engineering guidance) and the question as the person would be asked it. Write nothing from a parked decision
and plan nothing around a guessed answer. Go on with the branches that do not depend on it, and say which branches
wait.

Some owners exist only in some repositories, and a kind file parks for them only when the repository keeps them. A
repository keeps requirements when its planning file has a `## Requirements` section, says where accepted
requirements live, or names requirements as an owner under `## Decisions`. It keeps operations expectations when the
file has an `## Operations` section or names them as an owner under `## Decisions`, and specs when it has a
`## Specs` section. A decision the kind file parks only on such a condition, in a repository that does not keep that
owner, is not parked: put it to the person as a frontier question like any other, and record the answer where the
kind file says.

## Ending

The session is done when the frontier is empty: every branch visited or waiting on a parked decision, nothing left
silently assumed. Do not act on the plan until the person confirms that you have reached a shared understanding.

Then end with:

1. **The next step for the kind**: as the planning file's `## After grilling` section names it, or else the kind file's
   default. When a workflow skill ran this one, its next step is that workflow's. When there is no next step, or it
   names a skill that is not installed, summarise what was settled instead. When a parked decision blocks a
   branch, the owner's session comes first, and this plan resumes once it is accepted.
2. **The parked list, grouped by owner**, each entry with its question and the branches it blocks, so the person can
   start the next grill from it. Write "Parked: none" when it is empty.
