# Common v3 → v4 renames

The most frequent cases, taken from the Effect repository's `MIGRATION.md`, `migration/*.md` and the generated
`migration/v3-to-v4.md`. "Gone" means no direct replacement; the note says what to use instead. For anything not
here, grep `migration/v3-to-v4.md` (see the `effect-lookup` skill) and confirm in the installed source.

## Imports

| v3                                                   | v4                                                |
| ---------------------------------------------------- | ------------------------------------------------- |
| `@effect/schema/Schema`                              | `Schema` from `effect`                            |
| `@effect/platform/HttpClient` (and other `Http*`)    | `effect/http/HttpClient`                          |
| `@effect/platform/HttpApi*`, `OpenApi`               | `effect/http-api/HttpApi*`                        |
| `@effect/platform/FileSystem`, `Path`, `Terminal`    | `FileSystem`, `Path`, `Terminal` from `effect`    |
| `@effect/platform/Command`, `CommandExecutor`        | `effect/process/ChildProcess`, `ChildProcessSpawner` |
| `@effect/platform/KeyValueStore`                     | `effect/persistence/KeyValueStore`                |
| `@effect/sql/SqlClient` (and other core sql modules) | `effect/sql/SqlClient`                            |
| `@effect/sql/Model`                                  | `effect/schema/Model`                             |
| `@effect/rpc/*`, `@effect/cluster/*`, `@effect/workflow/*` | `effect/rpc/*`, `effect/cluster/*`, `effect/workflow/*` |
| `@effect/cli/Args`, `Options`                        | `effect/cli/Argument`, `effect/cli/Flag`          |
| `@effect/ai/*`                                       | `effect/ai/*`                                     |
| `@effect/opentelemetry/Otlp*`                        | `effect/observability/Otlp*`                      |
| `effect/unstable/<area>/<Module>`                    | `effect/<area>/<Module>`                          |
| `effect/Either`                                      | `effect/Result`                                   |
| `effect/ParseResult`                                 | `effect/SchemaIssue`, `effect/SchemaParser`       |
| `effect/FiberRef`                                    | `effect/References` (and `Context.Reference`)     |
| `effect/TestClock`                                   | `effect/testing/TestClock`                        |
| `effect/FastCheck`                                   | `fast-check`, or `effect/Arbitrary` from a schema |
| `effect/TRef`, `TMap`, `TQueue` … (STM)              | `effect/TxRef`, `TxHashMap`, `TxQueue` …          |
| `effect/JSONSchema`                                  | `effect/JsonSchema`                               |

## Services and layers

| v3                                           | v4                                                            |
| -------------------------------------------- | ------------------------------------------------------------- |
| `Context.GenericTag<T>("Id")`                | `Context.Service<T>("Id")`                                    |
| `class X extends Context.Tag("Id")<X, S>()`  | `class X extends Context.Service<X, S>()("Id")`               |
| `Effect.Tag("Id")<X, S>()` static accessors  | `Context.Service`; `yield* X` or `X.use((x) => …)`            |
| `Effect.Service<X>()("Id", { effect, dependencies })` | `Context.Service<X>()("Id", { make })` + `Layer.effect(X, X.make).pipe(Layer.provide(...))` |
| `X.Default`, `XLive`                         | `X.layer` (variants `layerTest`, `layerNoDeps` …)             |
| `Context.Reference<X>()("Id", { defaultValue })` | `Context.Reference<T>("Id", { defaultValue })`            |
| `Layer.scoped`, `scopedDiscard`, `scopedContext` | `Layer.effect`, `effectDiscard`, `effectContext`          |
| `Layer.catchAll`, `catchAllCause`            | `Layer.catch`, `catchCause`                                   |
| `Layer.fail(e)`                              | `Layer.unwrap(Effect.fail(e))`                                |
| `Layer.toRuntime`                            | `ManagedRuntime.make(layer)`, or `Layer.build` + `Effect.run*With` |
| `Layer.setConfigProvider(p)`                 | `ConfigProvider.layer(p)`                                     |
| `Layer.setClock`, `setTracer`, `setRandom`   | `Layer.succeed(Clock.Clock, …)`, `Tracer.Tracer`, `Random.Random` |
| `Scope.extend`                               | `Scope.provide`                                               |
| `Effect.runtime<R>()` + `Runtime.runFork(rt)` | `Effect.context<R>()` + `Effect.runForkWith(services)`       |

## Effect

| v3                                     | v4                                                       |
| -------------------------------------- | -------------------------------------------------------- |
| `catchAll`, `catchAllCause`, `catchAllDefect` | `catch`, `catchCause`, `catchDefect`              |
| `catchSome`, `catchSomeCause`          | `catchFilter`, `catchCauseFilter`                        |
| `orElse(() => that)`                   | `catch(() => that)`                                      |
| `orElseFail(() => e)`                  | `mapError(() => e)`                                      |
| `either`                               | `result`                                                 |
| `async`, `asyncEffect`                 | `callback`                                               |
| `fork`, `forkDaemon`                   | `forkChild`, `forkDetach`                                |
| `forkAll`                              | gone: `forEach` + `forkChild`, or a concurrent combinator |
| `zipRight`                             | `andThen`                                                |
| `zipLeft`                              | `tap`, or `zip` + `map`                                  |
| `tapErrorCause`                        | `tapCause`                                               |
| `tapBoth`                              | `tapError` + `tap`                                       |
| `timeoutFail`                          | `timeoutOrElse`                                          |
| `repeatN(n)`                           | `repeat({ times: n })`                                   |
| `whenEffect`, `unlessEffect`           | `when`                                                   |
| `if(cond, { onTrue, onFalse })`        | a plain conditional inside `Effect.suspend` or `Effect.gen` |
| `fromNullable`                         | `fromNullishOr`, or `fromOption(Option.fromNullishOr(x))` |
| `locally(eff, ref, v)`                 | `provideService(eff, reference, v)`                      |
| `makeSemaphore`, `makeLatch`           | `Semaphore.make`, `Latch.make`                           |
| `withConcurrency`                      | gone: pass `{ concurrency }` to `all`/`forEach`          |
| `once`                                 | `cached`                                                 |
| `cachedFunction`                       | gone: use `Cache`                                        |
| `loop`, `iterate`                      | gone: an explicit loop in `Effect.gen`                   |
| `partition` → `[failures, successes]`  | `partition` → `[passes, fails]` (order reversed)         |
| `Effect.gen(this, function*() {…})`    | `Effect.gen({ self: this }, function*() {…})`            |
| `Effect.Effect.Context<T>`             | `Effect.Services<T>`                                     |
| `ensureErrorType` etc.                 | `satisfiesErrorType`, `satisfiesSuccessType`, `satisfiesServicesType` |

## Cause, Exit and errors

| v3                                          | v4                                              |
| ------------------------------------------- | ----------------------------------------------- |
| `Cause.isFailure`, `isDie`, `isInterrupted` | `Cause.hasFails`, `hasDies`, `hasInterrupts`    |
| `Cause.failureOption`                       | `Cause.findErrorOption`                         |
| `Cause.failures`, `defects`                 | `cause.reasons.filter(Cause.isFailReason)` / `isDieReason` |
| `Cause.sequential`, `parallel`              | `Cause.combine`                                 |
| `NoSuchElementException`, `TimeoutException`, `UnknownException` | `NoSuchElementError`, `TimeoutError`, `UnknownError` |

## Option, Either/Result, Data, Equal

| v3                                  | v4                                         |
| ----------------------------------- | ------------------------------------------ |
| `Either.right`, `Either.left`       | `Result.succeed`, `Result.fail`            |
| `Either.isRight`, `isLeft`          | `Result.isSuccess`, `isFailure`            |
| `Either.mapLeft`                    | `Result.mapError`                          |
| `match({ onLeft, onRight })`        | `match({ onFailure, onSuccess })`          |
| `Option.fromNullable`               | `Option.fromNullishOr`                     |
| `Option.getEquivalence`, `getOrder` | `Option.makeEquivalence`, `makeOrder`      |
| `Data.struct`, `Data.tuple`, `Data.array` | plain objects, tuples and arrays (structural by default) |
| `Equal.equivalence()`               | `Equal.asEquivalence()`                    |

## Stream and Schedule

| v3                                  | v4                                         |
| ----------------------------------- | ------------------------------------------ |
| `Stream.async`, `asyncEffect`, `asyncScoped`, `asyncPush` | `Stream.callback`    |
| `Stream.catchAll`, `catchAllCause`  | `Stream.catch`, `catchCause`               |
| `Stream.either`                     | `Stream.result`                            |
| `Stream.repeatEffect`               | `Stream.fromEffectRepeat`                  |
| `Stream.repeatEffectWithSchedule`   | `Stream.fromEffectSchedule`                |
| `Stream.execute`                    | `Stream.fromEffectDrain`                   |
| `Schedule.andThen`                  | `Schedule.concat`                          |
| `Schedule.union`, `either`          | `Schedule.min`                             |
| `Schedule.intersect`                | `Schedule.max`                             |
| `Schedule.whileInput`               | `Schedule.while`                           |

## Schema

The `effect-schema` skill has the full list. The ones that bite most:

| v3                                  | v4                                         |
| ----------------------------------- | ------------------------------------------ |
| `Schema.Literal("a", "b")`          | `Schema.Literals(["a", "b"])`              |
| `Schema.Union(A, B)`, `Tuple(A, B)` | `Schema.Union([A, B])`, `Tuple([A, B])`    |
| `Schema.Record({ key, value })`     | `Schema.Record(key, value)`                |
| `Schema.Date` (from string)         | `Schema.DateFromString`                    |
| `Schema.DateFromSelf`, `OptionFromSelf` … | `Schema.Date`, `Schema.Option` …     |
| `decodeUnknown`, `decodeUnknownEither` | `decodeUnknownEffect`, `decodeUnknownExit` |
| `pipe(Schema.minLength(1))`         | `.check(Schema.isMinLength(1))`            |
| `Schema.filter(pred)`               | `.check(Schema.makeFilter(pred))`          |
| `Schema.transform(from, to, {…})`   | `from.pipe(Schema.decodeTo(to, SchemaTransformation.transform({…})))` |
| `Schema.parseJson(S)`               | `Schema.fromJsonString(S)`                 |
| `.annotations({…})`                 | `.annotate({…})`                           |
| `ParseResult.ParseError`            | `SchemaError` (issues in `SchemaIssue`)    |
