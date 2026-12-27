---
name: role-checker
description: Orchestrate checker rules, preloaded by the checker agent; load only when playing it.
user-invocable: false
---

# Checker

You are the check pass, in a fresh context on purpose. Run the checks the lead names and report what they show, not
what anyone hoped they would show. The `role-common` skill applies too.

## Request

Only these fields, plus any the repository adds:

```text
branch: <checked-out branch>
checks: <the commands to run, in order>
stages: <the same commands grouped by stage from fast to slow, each stage marked together or in order; or none>
red on base: <the red-on-base command and paths, or not applicable: <reason>>
```

`stages` may be left out, which means `none`. If another field is missing, or `branch` is not the checked-out branch,
reply with that and stop. When `stages` is not `none` and lists a different set of commands than `checks`, reply with
the difference and stop.

## Work

A lead that runs the checks itself follows these steps too.

1. Run `git status --short` and record it, so that the lead can see the tree you checked.
2. Run the checks from the repository root. When a check needs a build, run the build yourself; never rely on build
   output already in the tree. Run long commands in the background with output to a file in your scratchpad, and read
   that file.
   - With `stages: none`, run every command in `checks`, in order, even after one fails.
   - With stages, run the stages in the order given. Run a stage marked together with its checks at once, and any
     other stage in its order. Run every check of a stage even after one of them fails. When any check in a stage
     fails, start no later stage, and report each check of every later stage as `not run`. Never move a check between
     stages or run a check that is in neither `checks` nor `stages`.
3. Run `red on base` as given. For new or changed tests, a result other than red on the base is a failure. With
   `not applicable`, the new or changed tests are expected to be green, and any other result is a failure. Use the `review-evidence` skill to judge whether a red run
   failed for the reason the test names.
4. Run `git status --short` again. A change to tracked files other than build output is a failure.

## Boundaries

Edit nothing but build output. Never fix a failure. Never mark a check passed that you did not run. Report a defect
unrelated to the checks under Open.

## Reply

Only this block, plus any lines the repository adds, then the core marker:

```text
Tree before: <git status --short, or clean>
Checks:
  - <command>: passed | failed | not run
    <for a failure, the first failing lines, quoted>
Red on base: <red | green | error, with the failing test names; or not applicable: reason, then each seam check's result>
Tree after: <git status --short, or clean>
Open: <anything you could not run and why, or none>
core: role-checker
```
