# Effect v4 patterns

Worked examples for the sections of `SKILL.md`. Each block type-checks against `effect@4.2.0`; check names against
your installed version with the `effect-lookup` skill. Adapt identifiers, file layout and naming to the project's
conventions.

## A service with its errors and layers

```ts
import { Context, Effect, Layer, Option, Schema } from "effect"

export class User extends Schema.Class<User>("User")({
  id: Schema.String,
  name: Schema.NonEmptyString
}) {}

// Expected failures are tagged, schema-backed and carry domain facts.
export class UserNotFound extends Schema.TaggedError<UserNotFound>()("UserNotFound", {
  id: Schema.String
}) {}

export class UserStoreError extends Schema.TaggedError<UserStoreError>()("UserStoreError", {
  cause: Schema.Defect()
}) {}

// A lower-level dependency.
export class UserStore extends Context.Service<UserStore, {
  readonly get: (id: string) => Effect.Effect<Option.Option<User>, UserStoreError>
}>()("UserStore") {
  static readonly layerTest = Layer.succeed(
    UserStore,
    UserStore.of({
      get: (id) => Effect.succeed(id === "1" ? Option.some(new User({ id, name: "Ada" })) : Option.none())
    })
  )
}

// The public capability. Methods have no requirements of their own (R = never).
export class Users extends Context.Service<Users, {
  readonly find: (id: string) => Effect.Effect<User, UserNotFound | UserStoreError>
}>()("Users") {
  // The layer that builds Users needs UserStore; each call does not.
  static readonly layerNoDeps = Layer.effect(
    Users,
    Effect.gen(function*() {
      const store = yield* UserStore

      const find = Effect.fn("Users.find")(function*(id: string) {
        const user = yield* store.get(id)
        if (Option.isNone(user)) {
          return yield* new UserNotFound({ id })
        }
        return user.value
      })

      return Users.of({ find })
    })
  )

  // Hide the dependency (Layer.provide) or expose it too (Layer.provideMerge).
  static readonly layerTest = this.layerNoDeps.pipe(Layer.provide(UserStore.layerTest))
}

// Using it: yield the service, then call its methods.
export const greet = Effect.fn("greet")(function*(id: string) {
  const users = yield* Users
  const user = yield* users.find(id)
  return `Hello, ${user.name}`
}, Effect.catchTag("UserNotFound", () => Effect.succeed("Hello, stranger")))

// Provide the composed layer once, at the edge.
export const main = greet("2").pipe(Effect.provide(Users.layerTest))
```

## A value with a default that callers can override

```ts
import { Context, Effect } from "effect"

export const MaxAttempts = Context.Reference<number>("MaxAttempts", {
  defaultValue: () => 3
})

export const program = Effect.gen(function*() {
  const max = yield* MaxAttempts // 3 unless provided
  return max
})

export const withFive = program.pipe(Effect.provideService(MaxAttempts, 5))
```

## A resource owned by a layer

```ts
import { Context, Effect, Layer, Schema } from "effect"

export class DatabaseError extends Schema.TaggedError<DatabaseError>()("DatabaseError", {
  cause: Schema.Defect()
}) {}

interface Connection {
  readonly query: (sql: string) => Promise<ReadonlyArray<unknown>>
  readonly close: () => Promise<void>
}
declare const connect: (url: string) => Promise<Connection>

export class Database extends Context.Service<Database, {
  readonly query: (sql: string) => Effect.Effect<ReadonlyArray<unknown>, DatabaseError>
}>()("Database") {
  // A factory that takes decoded settings as a plain argument.
  static readonly layer = (settings: { readonly url: string }) =>
    Layer.effect(
      Database,
      Effect.gen(function*() {
        // Released when the layer's scope closes: on shutdown, failure or interruption.
        const connection = yield* Effect.acquireRelease(
          Effect.tryPromise({
            try: () => connect(settings.url),
            catch: (cause) => new DatabaseError({ cause })
          }),
          (connection) => Effect.promise(() => connection.close())
        )

        const query = Effect.fn("Database.query")((sql: string) =>
          Effect.tryPromise({
            try: () => connection.query(sql),
            catch: (cause) => new DatabaseError({ cause })
          })
        )

        return Database.of({ query })
      })
    )
}
```

## One error, several reasons

```ts
import { Effect, Schema } from "effect"

export class RateLimited extends Schema.TaggedError<RateLimited>()("RateLimited", {
  retryAfterSeconds: Schema.Number
}) {}
export class QuotaExceeded extends Schema.TaggedError<QuotaExceeded>()("QuotaExceeded", {}) {}

export class ProviderError extends Schema.TaggedError<ProviderError>()("ProviderError", {
  reason: Schema.Union([RateLimited, QuotaExceeded])
}) {}

declare const callProvider: Effect.Effect<string, ProviderError>

// Handle one reason; ProviderError stays in the error channel for the others.
export const handled = callProvider.pipe(
  Effect.catchReason("ProviderError", "RateLimited", (reason) =>
    Effect.succeed(`retry in ${reason.retryAfterSeconds}s`))
)
```

## Retries, timeouts and bounded concurrency

```ts
import { Duration, Effect, Schedule, Schema } from "effect"

export class Transient extends Schema.TaggedError<Transient>()("Transient", {}) {}
export class Rejected extends Schema.TaggedError<Rejected>()("Rejected", {}) {}

declare const fetchOne: (id: string) => Effect.Effect<string, Transient | Rejected>

export const fetchAll = (ids: ReadonlyArray<string>) =>
  Effect.forEach(
    ids,
    (id) =>
      fetchOne(id).pipe(
        // Only transient failures are retried, with capped, jittered backoff.
        Effect.retry({
          schedule: Schedule.exponential("100 millis").pipe(Schedule.jittered),
          times: 5,
          while: (error) => error._tag === "Transient"
        }),
        Effect.timeout(Duration.seconds(10))
      ),
    { concurrency: 4 }
  )
```

## Running: process entry point

```ts
import { NodeRuntime } from "@effect/platform-node"
import { Effect, Layer } from "effect"

declare const AppLayer: Layer.Layer<never>
declare const program: Effect.Effect<void>

// A program: signal handling, exit code and error reporting.
NodeRuntime.runMain(program.pipe(Effect.provide(AppLayer)))

// Or, when the application is only layers (an HTTP server, a worker):
// NodeRuntime.runMain(Layer.launch(AppLayer))
```

## Running: inside a framework you do not control

```ts
import { Context, Effect, Layer, ManagedRuntime } from "effect"

class Greeter extends Context.Service<Greeter, {
  readonly greet: (name: string) => Effect.Effect<string>
}>()("Greeter") {
  static readonly layer = Layer.succeed(Greeter, Greeter.of({ greet: (name) => Effect.succeed(`Hi ${name}`) }))
}

// Built once at startup and shared; layers are built on first use and kept.
export const runtime = ManagedRuntime.make(Greeter.layer)

// In a request handler: run an effect and get a Promise back.
export const handler = (name: string): Promise<string> =>
  runtime.runPromise(Effect.gen(function*() {
    const greeter = yield* Greeter
    return yield* greeter.greet(name)
  }))

// On shutdown: release everything the layers acquired.
export const shutdown = (): Promise<void> => runtime.dispose()
```
