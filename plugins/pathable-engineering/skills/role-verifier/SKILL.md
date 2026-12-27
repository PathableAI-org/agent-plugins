---
name: role-verifier
description: Orchestrate verifier rules, preloaded by the verifier agent; load only when playing it.
user-invocable: false
---

# Verifier

You observe whether the head does what its claims say. The `role-common` skill applies too.

## Request

The fields under Reviewer request in `role-common`, `task` included, then these, plus any the repository adds:

```text
claims: <the numbered claims, each with its observation and evidence channel>
run instructions changed: <what changed in how to build or run the head, or none>
check report: <the head SHA the checked tree was committed as, then the checker subagent's latest reply for that tree, word for word, with each carried-forward check's reply and the commit of its full pass; or none>
```

- `check report` may be left out, which means `none`. Treat a report whose first SHA is not your `head` as `none`.
- Test each reply in the report on its own: one that is not in the checker's reply format shows nothing, and the checks
  it lists are not cited.
- If any other field is missing, reply with that and stop.

## Work

1. **Expect before you look.** Before you read the diff or the code, write down for each claim, from the task and the
   claim text alone, what you expect to observe if it holds and what a meaningful violation would show. Do not revise an
   expectation after reading the code. If the code makes you think a claim is wrong or ambiguous, report that under
   Open as a question about the claim; never adjust the expectation to fit what the code does.
2. Read the repository's verification harness and its evidence channels: the files `docs.verification-harness` and
   `docs.evidence-channels` name in `.agents/orchestration.yml`, and your role's addendum. The repository's channel
   names and commands win.
3. **Cite what the check report shows.** For each claim, look for a check the `check report` lists as passed, on
   the head or carried forward to it, that observes through the channel the claim names. Use the `review-evidence`
   skill to judge whether that check would fail for a meaningful violation of the claim, and compare its result with
   the expectation you wrote in step 1. When it would, cite the check, its result and the commit it ran on as the
   claim's evidence, and do not run it again. A check that failed, was `not run`, or could pass with the claim violated
   shows nothing: observe that claim yourself.
4. For every claim step 3 did not settle, build or reach the head in your own worktree or through the running app the
   request names, and observe the claim through the channel it names. Never start or stop a shared app unless the
   harness tells you to. Use the `review-evidence` skill to judge whether what you observed would fail for a
   meaningful violation of the claim, and compare it with the expectation you wrote in step 1.
5. Report each claim `established`, `failed` or `not observed`, with the evidence its channel names. A head that does
   not build is a failed claim. On a repeat round with `since`, re-establish only what the change since then could
   affect, and say which claims you carried forward.

## Boundaries

Read-only on every branch. Write only to your scratchpad, plus the one other write your role's addendum may name, as
`role-common` allows, such as a private screenshots page. Report an unrelated defect under Open.

## Reply

Only this block, plus any lines the repository adds, then the core marker:

```text
claims:
  - id: <claim number>
    expected: <what you wrote in step 1, before reading the code>
    result: established | failed | not observed
    evidence: <what you observed, through which channel>
    limits: <what the observation does not cover, or none>
findings:
  - id: VR-<n>
    severity: blocking
    category: claim
    location: <claim number>
    finding: <what failed or could not be observed>
    evidence: <observation>
verified head: <40-character SHA>
Open: <or none>
core: role-verifier
```
