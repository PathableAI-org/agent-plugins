---
name: claims-in-vitest
description: Use when writing, changing or reviewing a Vitest test that protects a claim, with or without a spec, or a Vitest test that waits for code that is not built yet. Covers Vitest only; claim-coverage decides what a claim needs, and claims-in-typescript covers type tests, including ones Vitest runs.
---

# Protecting a claim with Vitest

[claim-coverage](../claim-coverage/SKILL.md) says when a claim is covered and which protection it needs. This skill says
how to do that in Vitest. The repository's own conventions win, starting with the `## Tests` section of
`.agents/planning.md`. Where this skill and the documentation of the installed Vitest version differ, the documentation
wins.

## Cite the claim

Put the claim ID in the test's title, followed by the rule in words:

```ts
test('FEE-1: a late fee never exceeds the loan price', () => { /* ... */ })
```

- Put the ID in a `describe` title instead only when every test inside would fail for that claim.
- With `test.each` or `test.for`, write the ID as fixed text in the title, never as a value from the table, so that a
  text search finds it.
- A test that [cites](../claim-coverage/SKILL.md#citations) more than one claim lists the IDs first: `FEE-1, FEE-4: ...`.
- Use the title, not Vitest's `tags`. By default a tag has to be declared in the configuration first, or the
  tests don't run.
- `vitest run -t 'FEE-1:'` runs the tests for one claim. The value is a pattern, so `FEE-1` alone also matches `FEE-10`.
  A pattern that matches nothing still exits with success: read the number of tests that ran.

## What it protects best

- Rules and calculations, tested through the module that holds them.
- Steps tried out of order, where no type refuses them.
- What appears only when a few modules are combined, or when the test holds two actors at the same point.

It does not check types. Vitest removes them before it runs a test, so `expectTypeOf` passes in an ordinary run whatever
the types are ([claims-in-typescript](../claims-in-typescript/SKILL.md)).

## Cover many inputs

- **A claim about a set of inputs** gets generated inputs, as `pathable-engineering:property-testing` describes. Use the
  repository's library inside an ordinary `test`. `await` the call that runs the property unless its type shows that it
  returns no promise. Some libraries return one even when the property itself is synchronous, and without the `await` the
  test is reported as passed before the property finishes.
- **A few named cases** go in `test.each` or `test.for`, with each row's values in the title so that a failure names its
  row. Rows are examples. They don't replace generated inputs for a claim about every input.

## See it fail

Plant the break the test is for in the code, run the test, and read the failure. It counts when an assertion about the
claim fails, with a value the claim forbids. An import error or a failing hook shows nothing. Then take the break out.

These let a test pass without checking its claim:

- **No assertion ran.** A test with none passes. When the assertions sit in a callback or a branch, add
  `expect.hasAssertions()` or `expect.assertions(n)`.
- **Any error will do.** `toThrow()` with no argument accepts every error, including one from a function that is not
  built. Name the error or the refusal the claim expects.
- **Retries.** With `retry` set, a test that fails and then passes is reported as passed. Set it to 0 for a test of
  actors that act at once.

## Before the code exists

Vitest records an expected failure with `test.fails`, or the option `{ fails: true }`. The test runs. It is reported as
passing while it fails, and it fails with `Expect test to fail` once it would pass, so the change that builds the code
has to remove the mark. `test.skip` and `test.todo` don't run the test, so never use them for this.

`test.fails` accepts every failure: a typing mistake, a `beforeEach` that throws or a timeout also counts. So:

1. Give the test something to import: the module, with its functions' signatures and no behaviour. When the module is
   missing, the whole file fails, marked or not. When only the export is missing, the marked test passes for the wrong
   reason.
2. Write the test as a plain `test` and run it. It has to fail because the behaviour is missing.
3. When the missing behaviour throws, no assertion was reached. For each test, make the function return a value that
   breaks that test's part of the claim, see its assertion fail, and undo that. Once the test is marked,
   `expect.hasAssertions()` no longer guards it, since that failure also counts as the expected one.
4. Change `test` to `test.fails`, or `test.each` to `test.fails.each`, and run it again.

- **One part of a claim in each marked test.** While any one assertion fails, the test stays green, so a second part
  that starts to work goes unnoticed.
- **Remove only the mark** when the code is right. The assertions stay as they were.
- **List what is pending** by searching for `.fails` and `fails: true`. Vitest counts these tests as `expected fail` in
  its summary since 4.1, and as passed before that.
- `test.fails` has no effect on type tests.
