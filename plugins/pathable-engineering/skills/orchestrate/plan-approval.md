# Plan approval

Read this when the profile sets `merge: plan-approved`, or when the task reverts a pull request. Shared by the
`orchestrate` and `to-epic` skills.

Under `merge: plan-approved`, a person approved the plan before work started, and a pull request whose evidence shows
the work stayed inside that plan merges without a person's approval at its head. The profile's `plan-approval` block
sets the mode, the marker label and the repository's extra person-only classes ([profile.md](profile.md#keys)).
Plan approval, its six items and its modes decide only a pull request that `merge-rules` does not class as routine;
a routine one takes routine self-merge, as [Approval](merging.md#approval) says.

## The six items

A pull request is **plan-approved** only when all six of these hold for its named head:

1. **Marked plan.** The issue the pull request closes, or the epic it is a sub-issue of, carries the
   `plan-approval.marker` label, and that issue's body has a `Plan approval:` line naming the person who approved
   the plan, the date and the session where they approved it.
2. **Not person-only.** No [person-only class](#person-only-classes) covers the pull request.
3. **Routine checks.** Items 2 to 5 of the routine self-merge list in [Approval](merging.md#approval) hold for the named head.
4. **Inside scope.** The scope reviewer reports no work outside the issue's scope on the named head, and no
   outside-scope finding from any round is closed as `justified`.
5. **Evidence intact.** `Test changes:` names nothing deleted, skipped or loosened, and `New dependencies:` is none or
   names only dev dependencies.
6. **No stop.** `Stops for the person` names no stop before the merge approval, and every `Decided without asking` entry is `drafted-claims` or
   `wording`.

Read the label and the `Plan approval:` line on GitHub when you check item 1, never from memory of an earlier read.
When an item fails, the pull request needs a person's approval, as under `merge: person`.

## Person-only classes

A pull request in any of these classes is never plan-approved. A repository adds classes through
`plan-approval.person-only` and through the classes its `merge-rules` names as person-only, and removes none of these.
A pull request that `merge-rules` says needs a person is not in a person-only class for that reason alone: it goes
through the six items like any other.

- an irreversible change, such as a data migration that drops data or anything sent outside the repository;
- a change to code that handles protected health or personal data, authentication, tenancy or sessions;
- a change to a guardrail, CI, hook, permission or check-configuration file;
- a new runtime dependency;
- a change to a contract (an API, schema, requirement or published interface) that the issue did not accept;
- a release pull request.

## Modes

`plan-approval.mode` takes one of three values. Default `shadow`.

- **`off`.** Act as `merge: person`. Record no `Plan approval:` line.
- **`shadow`.** Work out whether the pull request is plan-approved by the six items, and record the result on the
  Evidence section's `Plan approval:` line ([pull-request.md](pull-request.md#evidence-section)). Then ask the person
  for approval exactly as under `merge: person`, and merge or enqueue only as `merge: person` allows. When the person
  answers, record on the same line whether they changed anything before approving.
- **`on`.** The approver reads `plan-approval.mode` from the profile on the latest `origin/<default branch>`; when it is
  no longer `on`, act as that mode says. Then the approver confirms the six items for the named head. When they all
  hold, the approver replies `approved <head SHA>`; record `Approved by <session> at <SHA>` and `Plan approval: merged
  by plan approval`, then merge or enqueue. When any item fails, record `Plan approval: would self-merge no` with the
  first failing item, as in shadow mode, and ask the person as under `merge: person`.

The approver is the session that coordinates you ([parallel-delivery.md](parallel-delivery.md#approving-a-leads-pull-request)),
or you with no coordinating session, as for routine self-merge. In shadow mode the lead works out the result itself,
because the person approves either way.

Who may set the marker label is in [Rules every loop keeps](SKILL.md#rules-every-loop-keeps).

## Reverting a plan-approved pull request

When a change reverts, in whole or in part, a pull request whose Evidence section says `Plan approval: merged by plan
approval`:

1. File the revert as a defect as the repository says, naming the reverted pull request, its merged head and the
   issue it closed. When an open issue already records that defect, add those to it instead of filing another.
2. When the profile's `plan-approval.mode` is `on`, the change that reverts it sets the mode to `shadow`, in the same
   pull request. A mode of `shadow` or `off` stays as it is. Only a person sets the mode back to `on`.
