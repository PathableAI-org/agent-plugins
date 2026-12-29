# Running the requirements and formal-specs reviewers

Read when starting an agent that takes the [reviewer request](SKILL.md#request) outside the `orchestrate` loop. Shared
by the `reviewer-request`, `formal-specs:write-spec`, `write-requirement`, `write-operations-expectation`,
`acceptance-evidence`, `formal-specs:assess-spec` and `assess-tests` skills.

## Start

- **Only the request.** Start each agent from its definition with only the fields of the
  [request](SKILL.md#request). Each field has its default there, and your skill names only what it sets differently. Add
  no reasoning, no history, no word of the conversation and nothing you expect.
- **At the same time.** Agents you start together need nothing from each other to start, and none sees another's reply.
  The one exception is a [successful cheat](#a-successful-cheat).

## Stops for a blind reader

`formal-specs:coverage-reviewer` and `requirements:test-reviewer` stop before their report and ask for a **blind
reader**, an agent with no tools that sees only the text the reviewer wrote for it. Do what the stop's block says, line
by line, then resume the same reviewer. Its stops, the readers and its report are one round, and its review is finished
only when a reply holds the findings block.

The first stop may carry requirement problems, and the test reviewer's also claim problems. Pass them to the
person at once. When several of the same reviewer run together, this replaces the block's `meanwhile` line: pass
them on together, as soon as each has made its first stop.

## A successful cheat

When `requirements:claim-breaker` reports code that passes a claim's tests and breaks the claim, wait until the test
reviewer has given its report, then resume it with only a `cheats` field, put together as [its
definition](../../agents/test-reviewer.md#cheats) says. It is the same round. A cheat the test reviewer rejects is no
gap. Whether an accepted one is [likely](../claim-coverage/SKILL.md#likely-mistakes) takes both agents.

## A review that cannot be done

When an agent cannot be started, says that it could not do its review, or replies twice without its core marker, that
review was not done: say so to the person, with the reason. Never do a review yourself in its place, and never play a
blind reader.
