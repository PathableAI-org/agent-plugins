# Reviewing Effect v4 code

Walk this list for your own change before you finish, and when reviewing someone else's. Report a finding only when
you can point at the line and say what goes wrong; the project's own rules come first.

## Version and APIs

- [ ] Every Effect API used exists in the installed version with that signature (checked, not remembered).
- [ ] No v3 shapes: `Context.Tag`, `Context.GenericTag`, `Effect.Tag`, `Effect.Service`, `Either`, `catchAll`,
      `catchAllCause`, `Effect.fork`, `forkDaemon`, `Effect.async`, `Layer.scoped`, `FiberRef`, `Runtime<R>`,
      `@effect/platform`, `@effect/schema`, `effect/unstable/*` paths, `Schema.Literal("a", "b")`,
      `Schema.Union(A, B)`. Look up the v4 name with the `effect-lookup` skill.
- [ ] Unstable or experimental modules are used only where the task needs them, and the summary says so.

## Types tell the truth

- [ ] The error channel lists the failures a caller can act on, in the domain's vocabulary; internal failures are
      translated with `mapError` at the module boundary.
- [ ] No defect is turned into a typed error to satisfy a signature, and no typed error is silenced with
      `orDie`, `ignore` or `catch(() => Effect.void)` without a stated reason.
- [ ] No `as` casts on `Effect`, `Layer` or error types, and no `any` in effect signatures.
- [ ] Service methods have `R = never`; requirements are satisfied in the layer.
- [ ] Errors are matched by `_tag` (or `reason._tag`), not `instanceof` or message text.

## Structure

- [ ] Reusable effectful functions use `Effect.fn("Name")` (or `fnUntraced`), with extra behaviour passed as
      arguments, not `.pipe` on the function; no function only wraps `Effect.gen`.
- [ ] Failures inside generators use `return yield*`.
- [ ] Pure logic is plain functions, not effects.
- [ ] No `try`/`catch` inside a generator; `Effect.try`/`tryPromise` with a `catch` mapping instead.
- [ ] No `Effect.run*` inside an effect; one runtime per process, started at the edge.
- [ ] Layers are composed once and provided once; no `Effect.provide` scattered through business code.

## Resources, concurrency and time

- [ ] Everything acquired is released through `acquireRelease`, a layer's scope or `Effect.scoped`, including on
      failure and interruption.
- [ ] Concurrency is explicit and bounded where the work is unbounded (`{ concurrency: n }`).
- [ ] Forked fibers have an owner (`forkChild`, `forkScoped`, a `FiberSet`); `forkDetach` is justified.
- [ ] Retries use a `Schedule` or retry options, retry only the transient errors, and are bounded.
- [ ] No `Date.now()`, `new Date()`, `setTimeout` or `Math.random()` inside effects; `Clock`, `DateTime`,
      `Effect.sleep` and `Random` instead.

## Data at the boundary

- [ ] Untrusted input is decoded with `Schema` once, where it enters; there are no hand-written type guards or
      casts. See the `effect-schema` skill.
- [ ] Secrets are `Redacted` and never logged; logs use `Effect.log*` with annotations, not `console.log`.

## Evidence

- [ ] The type check passes, and the Effect language-service diagnostics pass if the project has them.
- [ ] Tests cover failures and cleanup as well as success, use test layers instead of module mocks, and control
      time with `TestClock`. See the `effect-testing` skill.
