---
name: effect-v3-to-v4
description: Use when Effect code, an example, a doc page or your own first draft uses v3 APIs (Context.Tag, Effect.Service, Either, catchAll, Effect.fork, Layer.scoped, FiberRef, @effect/platform or @effect/schema imports, effect/unstable paths), when migrating a project from Effect 3 to 4, or when a v4 type error looks like a renamed API. Translates v3 to v4 and says where the full rename map is.
---

# Translating Effect v3 to v4

v4 keeps the programming model (`Effect`, `Layer`, `Schema`, `Stream`) but renames, moves and removes a lot of API.
Most Effect code you have seen is v3, so a first draft from memory often contains v3 calls that either fail to
compile or, worse, compile with different behaviour. This skill is for catching and translating them.

**Check before you translate.** The table in `renames.md` covers the common cases. For anything else, use the
generated map in the Effect repository (`migration/v3-to-v4.md`, one line per v3 export) and the focused guides
next to it; the `effect-lookup` skill shows how to fetch and grep them for your version. Then confirm the v4 name
in the installed package's source.

## The changes that matter most

1. **Packages merged into `effect`.** `@effect/platform`, `@effect/rpc`, `@effect/cluster`, `@effect/cli`,
   `@effect/ai`, `@effect/sql` (core), `@effect/experimental` and `@effect/workflow` are now `effect` subpaths
   (`effect/http`, `effect/rpc`, `effect/sql` …). `@effect/schema` was merged even earlier: use `Schema` from
   `effect`. Platform, driver and provider packages (`@effect/platform-node`, `@effect/sql-pg`,
   `@effect/ai-openai`, `@effect/opentelemetry`, `@effect/vitest`) stay separate. All share one version number.
2. **No `unstable` in paths.** `effect/unstable/http` is `effect/http`. Instability is now a `@stability` JSDoc tag.
3. **Services.** `Context.Tag`, `Context.GenericTag`, `Effect.Tag` and `Effect.Service` are all
   `Context.Service`. Note the argument order: `Context.Service<Self, Shape>()("Id")`. There are no static
   accessors (use `yield*` or `Service.use`), no generated `Default` layer and no `dependencies` option: write
   `static readonly layer = Layer.effect(...)` and wire dependencies with `Layer.provide`.
4. **`Layer.scoped` is gone.** `Layer.effect` handles scoped acquisition. Likewise `Layer.scopedDiscard` →
   `Layer.effectDiscard`.
5. **Error handling renames.** `catchAll` → `catch`, `catchAllCause` → `catchCause`, `catchAllDefect` →
   `catchDefect`, `catchSome` → `catchFilter`. Typed recovery now always skips failures that also contain a defect.
6. **`Either` is `Result`.** `Either.right`/`left` → `Result.succeed`/`fail`; `isRight`/`isLeft` →
   `isSuccess`/`isFailure`; `Effect.either` → `Effect.result`; `onLeft`/`onRight` → `onFailure`/`onSuccess`.
7. **Fewer things are effects.** `Option`, `Result`, `Ref`, `Deferred`, `Fiber` and `Queue` can no longer be yielded
   or passed where an effect is expected. Use `Effect.fromOption`, `Effect.fromResult`, `Ref.get`,
   `Deferred.await`, `Fiber.join`, `Queue.take`. Services and `Config` are still effects.
8. **Forking.** `fork` → `forkChild`, `forkDaemon` → `forkDetach`; `forkAll` and `forkWithErrorHandler` are gone.
9. **Callbacks.** `Effect.async` and `asyncEffect` → `Effect.callback`; `Stream.async*` → `Stream.callback`.
10. **FiberRef is gone.** Fiber-local values are `Context.Reference`s; built-ins live in `References`
    (`References.CurrentLogLevel`, `MinimumLogLevel` …). `Effect.locally` → `Effect.provideService`.
11. **`Runtime<R>` is gone.** Use `ManagedRuntime`, or `Effect.context()` with `Effect.runForkWith`/`runPromiseWith`.
12. **Cause is flat.** `cause.reasons` is an array of `Fail | Die | Interrupt`; `Sequential`/`Parallel`/`Empty` are
    gone. `*Exception` classes are `*Error` (`NoSuchElementError`, `TimeoutError`, `UnknownError`).
13. **Schema changed substantially.** Variadic constructors take arrays (`Schema.Union([A, B])`,
    `Schema.Literals(["a", "b"])`, `Schema.Tuple([A, B])`), filters are `check(Schema.isX())`, decoding functions are
    `decodeUnknownEffect`/`decodeUnknownExit`/`decodeUnknownSync`, transformations use `decodeTo`, and
    `Schema.Date` no longer parses strings (use `Schema.DateFromString`). See the `effect-schema` skill.
14. **Behaviour changes that still compile.** `Equal.equals` is structural for plain objects and arrays.
    `Effect.partition` returns `[passes, fails]` (reversed). Nested `Effect.provide` calls reuse already-built
    layers. The runtime keeps the process alive while fibers wait (but `runMain` is still recommended). Check these
    when migrating tests that relied on v3 behaviour.

## Migrating a codebase

1. Bump `effect` and every `@effect/*` package to the same v4 version together. Remove packages that were merged.
2. Fix imports first (the import map at the top of `migration/v3-to-v4.md`), then type errors module by module,
   using the API reference section of that file for each error.
3. Grep for the behaviour changes in point 14; type checks will not find them.
4. Run the tests, and the Effect language-service diagnostics if the project uses them.
5. If a v3 API has no v4 equivalent (`none` in the map), rewrite around the primitive the map names rather than
   recreating the old helper.

## Spotting v3 in examples

Treat a source as v3 if it shows any of: `Context.Tag`, `Effect.Service`, `Effect.Tag`, `.Default` or `Live` layers,
`Either`, `catchAll`, `Effect.fork(`, `Layer.scoped`, `FiberRef`, `Schema.Literal("a", "b")`, `Schema.Union(A, B)`,
`@effect/platform/`, `@effect/schema`, `ParseResult`, `Runtime.runPromise(runtime)`. Translate the idea, not the
code, and check every name.
