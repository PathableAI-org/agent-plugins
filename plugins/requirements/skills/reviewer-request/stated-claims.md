# Stated claims

Read when a request holds `stated-claims`, or before you fill that field. Shared by the `reviewer-request`,
`assess-tests` and `claim-coverage` skills.

A **stated claim** is one sentence, given by whoever starts the agent, that says what must stay true. It is for a test
that cites no ID, such as a test of an [implementation rule](../claim-coverage/SKILL.md#claim-or-implementation-rule).
It has no ID, and no list or file in the repository keeps it: what stays is the test's title and comment.

## The field

`requirements:test-reviewer` and `requirements:claim-breaker` take it. It is `none`, or one entry for each claim:

```text
stated-claims:
  - claim: "<the sentence, quoted from its source>"
    source: <where it comes from: the issue, the pull request, the implementer's brief or reply, the person's words, or the lead for a test the lead wrote>
    tests: <each test meant to protect it, as file and title>
    new: <yes, or no when an earlier request for this task gave this claim in the same words>
```

- An entry never says which test looks weak, what the change was or what whoever wrote it expects.
- Both agents get the same entries, word for word.
- `new` left out means `yes`.

## Judging one

Judge every entry, whether or not the change touches its tests, and beside what `subject` or the changed files give. In
a [later round](SKILL.md#later-rounds), an entry with `new: yes` counts as changed since `since`.
Your own rules for a claim with an ID apply to it, read like this:

- **The tests that cite it** are the tests its entry names. A test no entry names is an uncited test. When a named test
  is not there, say so under `Limits` or `Not run`, and go on with the others.
- **What the spec says or gives for it** is the sentence itself, with what the spec says about the same things and what
  the code that depends on the rule needs. Never open its `source`.
- **Compared with `base`,** it counts as new when a test its entry names is new or changed since `base`, and as
  unchanged when none is.
- **Where your reply takes a claim ID,** write `stated: "<its words>"`, cut short once the whole sentence stands in the
  reply.
- **Pending marks, accepted gaps and the static check** are about claims with an ID. It has none of them.

Take nothing from the test's title or its assertions as the claim. That the sentence was stated settles neither that it
is right nor that it is an implementation rule.

## An unclear one

When careful readers would test a stated claim in two ways, it is unclear. This is no claim problem, because no accepted
claim is at fault. Judge only what holds under every reading, and report it under `escalation` in your report, without
picking or recommending a reading:

```text
- unclear stated claim: "<its words>"
  readings: <each competing reading, with a case whose result differs under it>
  waiting: <each test whose judgement depends on the answer>
```

Whoever started you settles it.
