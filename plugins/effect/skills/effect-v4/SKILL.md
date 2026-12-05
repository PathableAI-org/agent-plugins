---
name: effect-v4
description: Use when writing, changing or reviewing TypeScript code that uses Effect v4 (imports from "effect" or "@effect/*" at version 4): effects and generators, services and layers, typed errors, resources and scopes, running programs, concurrency, retries, configuration, time and logging. Gives the v4 idioms and the mistakes agents make most often.
---

# Writing Effect v4 code

An `Effect<A, E, R>` is a lazy description of a program that succeeds with `A`, fails with an expected error `E`, and
needs the services `R`. Nothing runs until a runtime runs it. Good Effect code keeps all three channels honest: the
types say what can fail and what is needed, and the runtime is started once, at the edge of the process.

**The repository wins.** Follow the project's own Effect guide, lint rules and existing patterns first. Where this
skill and the project differ, the project is right for that project.

**Check every API.** If you are not sure an API exists in v4 with that name and signature, use the `effect-lookup`
skill before writing it. If you see v3 shapes (`Context.Tag`, `Effect.Service`, `Either`, `catchAll`, `Effect.fork`,
`@effect/platform` imports), they are v3: look up the v4 equivalent instead of using them. Schema has its own skill (`effect-schema`), and so do
tests (`effect-testing`).

`patterns.md` has a complete worked example of each section below. `review.md` is the checklist for reviewing Effect
code, yours or someone else's.

## Writing effects

- Use `Effect.gen(function*() { ... })` for inline sequential code; `yield*` an effect to get its value.
- For a reusable function that returns an effect, use `Effect.fn("Module.name")(function*(arg) { ... })`. The name
  becomes a tracing span and a stack frame. Use `Effect.fnUntraced` for hot paths and small helpers where a span adds
  nothing. Do not write a plain function that only returns `Effect.gen(...)`.
- Add behaviour to an `Effect.fn` by passing combinators as extra arguments after the generator
  (`Effect.fn("x")(function*() {...}, Effect.catchTag(...), Effect.withSpan(...))`), not with `.pipe` on the result.
- Annotate the return type, when you want one, with `Effect.fn.Return<A, E, R>`.
- Fail with `return yield* new MyError({...})` (or `return yield* Effect.fail(...)`). The `return` tells TypeScript
  the rest of the function does not run.
- A pure calculation does not need to be an effect. Use an effect when the code needs a service, can fail in a way
  the caller must handle, is asynchronous, or touches the outside world.
- Avoid point-free calls such as `Effect.map(fn)`; write `Effect.map((x) => fn(x))`. Point-free use can erase
  generics and overloads.
- Lift other shapes explicitly: `Effect.sync` (side effect that cannot throw), `Effect.try({ try, catch })`
  (side effect that can throw), `Effect.tryPromise({ try: (signal) => ..., catch })` (Promise API; pass the
  `AbortSignal` on), `Effect.callback` (callback API; was `Effect.async`), `Effect.fromOption` and
  `Effect.fromResult` (an `Option` or `Result` is not an effect in v4 and cannot be yielded directly).

## Services and layers

- Define a service as a class: `class Users extends Context.Service<Users, { ...interface... }>()("Users") {}`. The
  string is the service's identity, so it must be unique in the process. Follow the project's convention for it
  (some use the class name, some a `package/path/Name` key).
- Write the interface as readonly methods returning effects. Keep service methods free of their own requirements
  (`R = never`): dependencies belong to the layer that builds the service, not to each call.
- Build the implementation in a layer attached to the class: `static readonly layer = Layer.effect(Users, Effect.gen(...))`,
  returning `Users.of({ ... })`. `Layer.effect` also takes care of `Scope`, so resources acquired while building the
  service are released when the layer is torn down. (There is no `Layer.scoped` in v4.)
- Name layers `layer`, with suffixes for variants: `layerTest`, `layerNoDeps`, `layerConfig`. Not `Live` or
  `Default`.
- Wire dependencies explicitly with `Layer.provide` (hide the dependency) or `Layer.provideMerge` (also expose it).
  There is no `dependencies` option and no generated default layer.
- Compose the application's layers once and provide them once, at the entry point. Prefer composing layers to
  calling `Effect.provide` in many places.
- In code, get a service with `const users = yield* Users`. `Users.use((u) => u.find(id))` exists, but `yield*` keeps
  dependencies visible.
- Use `Context.Reference` for a value with a sensible default that a caller or test may override per program
  (a policy, a feature flag, a limit). Provide an override with `Effect.provideService`.
- Layers are memoised by identity: the same layer value used twice in one graph is built once. Use `Layer.fresh` or
  `Effect.provide(layer, { local: true })` when you really need separate instances.

## Errors

- Two kinds of failure. **Expected errors** go in `E`, are typed and are handled. **Defects** (bugs, impossible
  states, broken invariants) are thrown or `Effect.die`d and are not in the type. Do not turn a defect into a typed
  error to make a type check pass, and do not swallow one into a success.
- Define expected errors with `Schema.TaggedError`:
  `class UserNotFound extends Schema.TaggedError<UserNotFound>()("UserNotFound", { id: Schema.String }) {}`.
  Construct with `new UserNotFound({ id })`; it is yieldable, so `return yield* new UserNotFound({ id })` fails.
  Wrap an unknown cause in a field typed `Schema.Defect()`.
- Recover with `Effect.catchTag("UserNotFound", ...)`, `Effect.catchTag(["A", "B"], ...)`, `Effect.catchTags({...})`
  or `Effect.catch` (all typed errors; was `catchAll`). Use `Effect.mapError` to translate an error into your own
  vocabulary, not `catch` followed by `fail`.
- When one error has several distinguishable causes, give it a `reason` field that is a union of tagged errors, and
  handle reasons with `Effect.catchReason` / `catchReasons` or lift them with `Effect.unwrapReason`.
- Discriminate on `_tag`, never with `instanceof` or by matching message text. Messages are for people and change.
- Typed recovery (`catch*`, `retry`, `option`, `result`, `ignore` …) skips any failure that also contains a defect.
  Use `Effect.catchCause` or `Effect.catchDefect` when you truly must handle defects, for example at a top-level
  boundary that logs and responds.
- Translate errors into transport outcomes (HTTP status, exit code) once, at the boundary. Domain errors carry
  domain facts.

## Resources and scope

- Acquire anything that must be released with `Effect.acquireRelease(acquire, (resource, exit) => release)`. The
  release runs on success, failure and interruption.
- Long-lived resources (pools, clients, background fibers) belong in a layer, so the layer's scope owns them.
- For a short-lived resource inside a program, close the scope with `Effect.scoped`.
- `Effect.addFinalizer` and `Effect.ensuring` add cleanup; `Effect.onExit`/`onError`/`onInterrupt` observe how an
  effect ended.

## Running programs

- Run once, at the process edge. In Node, `NodeRuntime.runMain(program)` from `@effect/platform-node` (Bun:
  `BunRuntime.runMain`) adds signal handling, exit codes and error reporting. For a server or worker that is "just
  layers", `Layer.launch(AppLayer)` turns a layer into a program that runs until interrupted.
- Inside a framework you do not control (Next.js, Hono, Express handlers, queue consumers), build one
  `ManagedRuntime.make(AppLayer)` at startup, call `runtime.runPromise(effect)` in handlers, and `runtime.dispose()` on
  shutdown. Do not build a runtime per request.
- Never call `Effect.runPromise`/`runSync`/`runFork` inside another effect. Compose instead; to escape into a
  callback from inside an effect, capture services with `Effect.context()` and use `Effect.runForkWith(services)`.
- Importing a module must not start a runtime or do I/O.

## Concurrency

- `Effect.all([...])` and `Effect.forEach(items, f)` are sequential by default. Pass `{ concurrency: n }` or
  `"unbounded"` deliberately; there is no ambient concurrency setting in v4.
- Fork with `Effect.forkChild` (interrupted with its parent; was `fork`), `Effect.forkScoped` (lives as long as the
  scope), `Effect.forkIn(scope)` or `Effect.forkDetach` (independent; was `forkDaemon`). Join with `Fiber.join`, stop
  with `Fiber.interrupt`. A `Fiber`, `Deferred`, `Ref` or `Queue` is not an effect in v4: use `Fiber.join`,
  `Deferred.await`, `Ref.get`, `Queue.take`.
- Prefer high-level tools to raw fibers: `Effect.race`, `Effect.timeout`, `Semaphore.make(n)` with `withPermits`,
  `Queue`, `PubSub` for fan-out, `FiberSet`/`FiberMap`/`FiberHandle` for managed background fibers, `Stream` for
  sequences.
- Retry and repeat with `Effect.retry`/`Effect.repeat` and either a `Schedule` (`Schedule.exponential`, `spaced`,
  `recurs`, `jittered`, `upTo`, `while`; combine with `Schedule.min` for the faster delay, `Schedule.max` for the
  slower, `Schedule.concat` to run one after another) or an options object (`{ schedule, times, while, until }`).
  Say which errors are retried with `while` or `until`. Never hand-roll a recursive retry loop.

## Configuration, time, randomness and logging

- Read process settings with `Config` (`Config.String`, `Config.Port`, `Config.Redacted` for secrets) at startup,
  decode them once, and pass plain values into layer constructors, unless the project does it differently.
- Inside effects use `Clock`, `DateTime` and `Effect.sleep`, not `Date.now()`, `new Date()` or `setTimeout`, and
  `Random`, not `Math.random()`, so tests can control them. (Cryptographic identifiers still come from `crypto`,
  inside `Effect.sync`.)
- Log with `Effect.log`/`logInfo`/`logWarning`/`logError`/`logDebug` and structured annotations
  (`Effect.annotateLogs`), not `console.log`. Add spans with `Effect.fn` names or `Effect.withSpan`. Never log
  secrets or raw untrusted input; wrap secrets in `Redacted`.

## Data types and helpers

- `Option` for absence; `Result` (not `Either`) for a pure success-or-failure value; `Exit` and `Cause` for how an
  effect ended. `Cause` is a flat list of `reasons` (`Fail`, `Die`, `Interrupt`) in v4.
- Use `Predicate` helpers (`Predicate.isString`, `isObject`, `isTagged`, …) instead of writing your own guards, and
  `Schema` to parse untrusted data instead of hand-written checks.
- `Equal.equals` is structural for plain objects, arrays, maps and sets in v4.
- Several Effect modules share a name with a JavaScript global: `Array`, `BigInt`, `Boolean`, `Function`, `Number`,
  `RegExp`, `Request`, `String`, `Symbol`. Importing `{ String }` from `"effect"` shadows the global in that file.
  Alias them (`import { String as Str } from "effect"`) unless the project already does otherwise.
- `DateTime`, `Duration` (`"5 seconds"` strings are accepted where `Duration.Input` is), `BigDecimal` and `Redacted`
  replace ad-hoc date, time-span, money and secret handling.

## Higher-level modules

HTTP clients and servers (`effect/http`, `effect/http-api`), SQL (`effect/sql` with an `@effect/sql-*` driver), CLI
(`effect/cli`), child processes (`effect/process`), AI (`effect/ai` with an `@effect/ai-*` provider), RPC, cluster,
workflow and observability exporters all live in `effect` subpaths in v4 and are marked unstable. Do not add one to a
project because an example uses it; use it when the task needs it and the project has agreed to the dependency. When
you do, start from its `ai-docs` example (see `effect-lookup`).

## Before you finish

Type-check against the installed version. If the project has the Effect language service, run its diagnostics too
(`effect-language-service diagnostics --project tsconfig.json`, or the project's script for it): plain `tsc` does
not report them. Fix findings; do not suppress them. Then walk `review.md`.
