---
name: effect-testing
description: Use when writing, fixing or reviewing tests for Effect v4 code with @effect/vitest: it.effect and it.live, test layers instead of mocks, shared or per-test layers, controlling time with TestClock, asserting typed failures and cleanup, and schema-driven property tests.
---

# Testing Effect v4 code

Effect code is testable because its dependencies are in the type: a test provides different layers instead of
patching modules, and time, randomness and logging are services the test controls. Use that. A test that needs
`vi.mock`, `vi.spyOn` on a module, real sleeps or a real clock is usually a sign the code under test reaches around
its services.

**The repository wins.** Follow the project's test layout, naming, helpers and its rules on what evidence a change
needs (the `pathable-engineering` skills cover the latter if the project uses them). This skill covers the Effect
mechanics. `examples.md` has worked examples that pass against `effect@4.2.0`.

## The runner

Use `@effect/vitest` at the same version as `effect`. It wraps Vitest:

- `it.effect("name", () => Effect.gen(function*() { ... }))` runs an effect as a test. It provides a `Scope` (closed
  when the test ends) and the test services, including a `TestClock` that does **not** move unless you move it.
- `it.live(...)` runs with the real clock and services. Use it only when the test is about real time.
- `it.effect.each([...])(...)` for tables, `it.effect.skip`, `.only`, `.fails` as in Vitest.
- `it.effect.prop("name", [Schema.String, ...], ([s]) => Effect.gen(...))` and `it.prop(...)` (synchronous) run
  property tests with inputs generated from schemas.
- `layer(L)("suite", (it) => { ... })` builds `L` once for the block and shares it across its tests;
  `it.layer(L2)(...)` nests; `{ buildPerTest: true }` builds a fresh copy for each test.
- Assertions: `assert` from `@effect/vitest` (`assert.strictEqual`, `assert.deepStrictEqual`, `assert.isTrue`, …)
  or Vitest's `expect`. `@effect/vitest/utils` adds `assertSome`, `assertNone`, `assertSuccess`, `assertFailure`,
  `assertExitSuccess`, `assertExitFailure`.

Imports: `import { assert, describe, it, layer } from "@effect/vitest"` and
`import { TestClock } from "effect/testing"`.

## Provide test layers, not mocks

- Give each service a `layerTest` (or build one in the test file) that implements its interface with in-memory
  state, usually a `Ref`. Provide it with `Effect.provide(Service.layerTest)` or a `layer(...)` block.
- Expose the in-memory state as its own small service (for example `TodoRepoTestRef`) merged into the test layer
  with `Layer.provideMerge`, so tests can seed and inspect it.
- Test the real service implementation with test layers for its dependencies (`Service.layerNoDeps` plus test
  dependencies), not a fake of the service itself.
- Fresh state per test unless sharing is the point: a `layer(...)` block shares one instance across its tests, so
  state leaks between them. Use `buildPerTest: true`, provide the layer inside each test, or reset state.
- Override a `Context.Reference` (a policy, a limit) with `Effect.provideService` in the test instead of patching a
  module-level constant.

## Assert failures, not only success

- Get a typed failure as a value with `Effect.flip` (the error becomes the success) and assert on its `_tag` and
  fields, or with `Effect.exit` and inspect the `Exit`.
- Assert on structure (`_tag`, `reason._tag`, fields), never on message text.
- A defect is not a typed error: `Effect.flip` will not catch it. Use `Effect.exit` and check
  `Cause.hasDies(exit.cause)` when a defect is the expected outcome.
- Check cleanup: record releases in a `Ref` from the test layer, run the effect (including a failing or interrupted
  run), and assert the release happened.

## Control time

- In `it.effect`, `Effect.sleep`, `Effect.timeout`, schedules and `Clock` use the `TestClock`. Fork the effect, move
  time with `TestClock.adjust("1 minute")` (or `setTime`), then `Fiber.join` it. Without the adjust, a sleeping test
  hangs until Vitest's timeout.
- This only works if the code under test uses Effect's clock. `Date.now()`, `new Date()` and `setTimeout` inside
  effects bypass it; fix the code rather than switching the test to `it.live`.
- For retries, assert both the number of attempts (count in a `Ref`) and the outcome after the schedule is
  exhausted.

## Property tests

Effect schemas double as generators. Pass schemas to `it.effect.prop`/`it.prop`, or derive a fast-check arbitrary
with `Arbitrary` from `effect` when you need one directly. Good candidates: encode/decode round trips
(`decode(encode(x)) == x`), invariants of pure domain functions, and model comparisons. For when a property is worth
writing and how to make it meaningful, use the `property-testing` skill if available.

## Common mistakes

- Using `it(...)` with `Effect.runPromise` inside instead of `it.effect`: you lose the test services and scope.
- Calling `Effect.runPromise` inside an `it.effect` body.
- Forgetting `return` or `yield*` so an effect is built but never run, and the test passes vacuously.
- Asserting only the happy path.
- Sharing a stateful `layer(...)` across tests that assume a clean state.
- Writing assertions that cannot fail (for example `count >= 0`). Check each assertion would fail on a broken
  implementation.
