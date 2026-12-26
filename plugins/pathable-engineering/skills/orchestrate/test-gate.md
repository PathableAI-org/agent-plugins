# Test gate

Read this when the profile has `test-gate`: at [Start](SKILL.md#start) step 6, and at [Round](SKILL.md#round) step 1.
Without that key, skip it.

The **test gate** is a set of reviews that run once the task's durable tests are written and before the code that makes
them pass, so that a weak test is fixed while nothing depends on it. The profile's `test-gate` entries
([profile.md](profile.md#adding-a-test-gate-review)) say what runs in it.

## At Start

1. Match the entries against the expected files of the [tests part](#the-tests-part) and the task. An entry applies when
   one of those files matches its `paths`, or when the answer to its `when` is yes or you are unsure. One with neither
   applies to every tests part. Tell the person which entries apply.
2. Confirm that every entry is well formed, as [profile.md](profile.md#adding-a-test-gate-review) defines it, and that
   the Agent tool lists each agent that applies. A failure is the `subagent` [stop](SKILL.md#stop-points-that-stay):
   name the entry and what is wrong, and never go on without the reviewer unless the person's answer says so.

The gate does not run when no entry applies, or when the task adds no durable test and changes what none asserts, such as
a task that builds the code for tests already merged. Then build as [build.md](build.md) says, with no tests part.

## The tests part

Build the task in two steps:

1. **The tests part:** the durable tests, their helpers and fixtures, and the types and signatures the tests need, with
   no behaviour. A signature's body refuses to run, such as by throwing an error that says it is not built. It never
   returns a sample value.
2. **The code part,** everything else, which starts only when the gate is [clear](#clear).

A file that holds a signature is in the tests part and again in the code part. When the profile has `builders`,
[assign](specialists.md#assign) and order the builders within each part.

Brief the tests part's builder with the [implementer brief](build.md#implementer-brief). Its `task` says that it writes
no behaviour, and its `quick checks` run the new tests, where a failure is expected. Under `Scaffolding` it reports, for
each new test, the failure it saw and whether the missing behaviour caused it. Only in a tests-only task does it mark
the waiting tests, as [Tests before their code](build.md#tests-before-their-code) says. Do not run the check pass or
commit yet.

## Gate round

1. Match the entries again, against the files of the tests part as they are now. An entry that applied stays.
2. Copy every file in the request's `files` to a folder for this round in your scratchpad, and note the round's `base`
   and the paths it deletes. Keep each round's copy until the pull request merges.
3. Start every reviewer that applies, in parallel, each with only this request:

   ```text
   base: <40-character base SHA>
   head: none
   files: <every file that differs from base, committed or not, as paths>
   round: <n of the gate>
   previous: <its own earlier gate findings with your answers, or none>
   since: none
   task: <as review.md gives it to a repository reviewer>
   <each of the entry's extra-fields, or none for one with nothing to carry>
   ```

   A reviewer with `earlier-tests` among its `extra-fields` gets the previous round's copy in it, with that round's
   `base` and deleted paths. In the first round it gets `none`, or, when the gate
   [runs again after it was clear](#after-the-gate), the copy of the cleared tests.

   The gate reads uncommitted files, so no one edits the tree until every reviewer has replied.
4. When a reviewer's `extra-fields` take evidence another gate reviewer produced, such as code that passed the tests
   and still broke a claim, resume it, or start it again, with that evidence before you answer the finding it came from.
   Send the evidence alone, without what the other reviewer concluded. Its judgement of the evidence wins: a finding it
   calls not blocking is advisory from then on, and needs no closure from the reviewer that raised it. A finding it calls
   more serious than the first reviewer did is blocking, unless that reviewer says that the previous round's tests missed
   the same thing.
5. Answer every finding, as [review.md](review.md#answering-findings) says for a blocking or an advisory one, except
   that a fix goes to the builder of the tests part and that [a new round](#clear) replaces the commit. Brief a fix by the
   part of the claim the tests miss, with the case that shows it, so that the test enforces the claim and does not only
   refuse that one case.
6. Answer an advisory finding about a gap by adding the case, or by giving your reason in the pull request. The reason is
   enough for a **reported-only gap**, which the reviewer names as one, and the person is not asked. Any other gap
   stays only as an accepted gap: ask the person, and go on with the gate meanwhile.

A gate reviewer's findings, core marker and escalations are treated as any reviewer's are. A
[claim problem](review.md#claim-problems) holds back only the tests and code that depend on the claim. Once that work
may go on, those tests go through the gate before their code. At a [requirement problem](requirement-problem.md), the
code part does not start.

### Clear

The gate is **clear** when every reviewer that applies has replied on the tests as they stand, apart from cases added
since that take no round, no blocking finding is open and no escalation is open. Tests that wait for the person's answer
to a `claim-problem` or `test-gate` stop do not count: the gate clears without them, and only the code that depends on
them waits. Move them, with the helpers and signatures that only they need, out of the tree into your scratchpad, so
that the rest can pass its checks and be committed, and restore the version at `base` of any that existed there. Bring
them back for their own gate round once the dependent work may go on. A fix for a blocking finding, and any other change
to what a test asserts, takes a new round from every reviewer that applies. A blocking finding you justify goes back
only to the reviewer that raised it. An advisory fix that changes no assertion takes no round, and neither does an
**added case**: a new input, row or test for something whose tests the gate has already judged, which changes no
existing assertion and fixes no blocking finding.

When a blocking finding, new or carried, is still open at the end of gate round three, which is after two fixes, stop
for the person (`test-gate`). Give the case that shows the weak test, and offer another way to protect the claim, one
more fix that you describe, or leaving that part of the claim unprotected, which is an accepted gap.

## After the gate

Keep a copy of the cleared tests, with their helpers, fixtures, types and signatures, as [step 2](#gate-round) of the
gate round says. Then:

- **A tests-only task** has no code part. Go on to the check pass, as
  [Tests before their code](build.md#tests-before-their-code) says.
- **Any other task:** brief a fresh builder for the code part. Under `earlier work`, list the tests part's
  files as `keep`, except that a file with a signature body still to be built is `rework` for the builder whose part
  holds it: keep the signature, replace the body. Under `protected`, name what the cleared tests assert, and the types
  and signatures.

**Nobody changes what a cleared test asserts while the code is built,** you included. When a builder replies, compare
the tests with your copy. Moving a test file, fixing an import or taking off a mark that says the test waits for its code
is fine. Undo any other change, and treat its reason as a conflict.

**A builder that thinks a cleared test is wrong** reports it under Conflicts and leaves the test as it is. Settle the
conflict as [build.md](build.md#when-the-implementer-reports-a-conflict) says. When the test is to change, the code that
depends on it waits, the tests part's builder changes it, and the gate runs again on it. The code goes on when the gate is
clear.

The same holds for any later change to what a cleared test asserts, and for a new durable test other than an [added
case](#clear), whatever asks for it: a check failure, a review finding or a verifier's result. A gate that runs again
after it was clear counts its rounds from one.

The gate replaces no later review. A reviewer listed under `reviewers` runs after the code as [Round](SKILL.md#round)
says, even when the gate ran the same agent. That is where a check that needs the code belongs, such as planting a bug
to see a test fail. Its first request carries the copy of the cleared tests when its `extra-fields` hold
`earlier-tests`.
