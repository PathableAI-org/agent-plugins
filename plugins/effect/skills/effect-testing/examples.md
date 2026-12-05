# Effect v4 testing examples

These pass with `effect@4.2.0` and `@effect/vitest@4.2.0`. Check names against your installed version with the
`effect-lookup` skill.

## A service tested through test layers, including failures

```ts
import { assert, describe, it, layer } from "@effect/vitest"
import { Context, Effect, Layer, Option, Ref, Schema } from "effect"

class Todo extends Schema.Class<Todo>("Todo")({ id: Schema.Int, title: Schema.String }) {}

class TodoNotFound extends Schema.TaggedError<TodoNotFound>()("TodoNotFound", { id: Schema.Int }) {}

// In-memory state exposed as its own service so tests can seed and inspect it.
class TodoStore extends Context.Service<TodoStore, Ref.Ref<ReadonlyArray<Todo>>>()("TodoStore") {
  static readonly layer = Layer.effect(TodoStore, Ref.make<ReadonlyArray<Todo>>([]))
}

class Todos extends Context.Service<Todos, {
  readonly add: (title: string) => Effect.Effect<Todo>
  readonly get: (id: number) => Effect.Effect<Todo, TodoNotFound>
}>()("Todos") {
  static readonly layerNoDeps = Layer.effect(
    Todos,
    Effect.gen(function*() {
      const store = yield* TodoStore
      const add = Effect.fn("Todos.add")(function*(title: string) {
        const todos = yield* Ref.get(store)
        const todo = new Todo({ id: todos.length + 1, title })
        yield* Ref.set(store, [...todos, todo])
        return todo
      })
      const get = Effect.fn("Todos.get")(function*(id: number) {
        const todos = yield* Ref.get(store)
        const found = Option.fromUndefinedOr(todos.find((todo) => todo.id === id))
        if (Option.isNone(found)) return yield* new TodoNotFound({ id })
        return found.value
      })
      return Todos.of({ add, get })
    })
  )

  // The real implementation over in-memory state; provideMerge keeps TodoStore visible to tests.
  static readonly layerTest = this.layerNoDeps.pipe(Layer.provideMerge(TodoStore.layer))
}

describe("Todos", () => {
  it.effect("adds and reads back a todo", () =>
    Effect.gen(function*() {
      const todos = yield* Todos
      const added = yield* todos.add("write tests")
      const read = yield* todos.get(added.id)
      assert.deepStrictEqual(read, added)
      assert.strictEqual((yield* Ref.get(yield* TodoStore)).length, 1)
    }).pipe(Effect.provide(Todos.layerTest)))

  it.effect("fails with TodoNotFound for an unknown id", () =>
    Effect.gen(function*() {
      const todos = yield* Todos
      // flip turns the typed error into the success value.
      const error = yield* Effect.flip(todos.get(42))
      assert.strictEqual(error._tag, "TodoNotFound")
      assert.strictEqual(error.id, 42)
    }).pipe(Effect.provide(Todos.layerTest)))
})

// A fresh layer per test, so state does not leak between them.
layer(Todos.layerTest, { buildPerTest: true })("Todos (per-test layer)", (it) => {
  it.effect("starts empty", () =>
    Effect.gen(function*() {
      assert.strictEqual((yield* Ref.get(yield* TodoStore)).length, 0)
    }))
})
```

## Retries and timeouts under the TestClock

```ts
import { assert, it } from "@effect/vitest"
import { Effect, Fiber, Ref, Schedule, Schema } from "effect"
import { TestClock } from "effect/testing"

class Unavailable extends Schema.TaggedError<Unavailable>()("Unavailable", {}) {}

it.effect("retries three times with a one-second spacing, then gives up", () =>
  Effect.gen(function*() {
    const attempts = yield* Ref.make(0)
    const call = Ref.update(attempts, (n) => n + 1).pipe(Effect.andThen(Effect.fail(new Unavailable())))

    const fiber = yield* call.pipe(
      Effect.retry({ schedule: Schedule.spaced("1 second"), times: 3 }),
      Effect.flip,
      Effect.forkChild
    )

    // Virtual time: nothing sleeps for real.
    yield* TestClock.adjust("3 seconds")
    const error = yield* Fiber.join(fiber)

    assert.strictEqual(error._tag, "Unavailable")
    assert.strictEqual(yield* Ref.get(attempts), 4) // first try + 3 retries
  }))

it.effect("times out a slow call", () =>
  Effect.gen(function*() {
    const fiber = yield* Effect.sleep("1 minute").pipe(
      Effect.timeoutOption("10 seconds"),
      Effect.forkChild
    )
    yield* TestClock.adjust("10 seconds")
    const result = yield* Fiber.join(fiber)
    assert.isTrue(result._tag === "None")
  }))
```

## Cleanup happens on failure

```ts
import { assert, it } from "@effect/vitest"
import { Effect, Exit, Ref } from "effect"

it.effect("releases the resource when the use fails", () =>
  Effect.gen(function*() {
    const released = yield* Ref.make(false)
    const resource = Effect.acquireRelease(Effect.succeed("handle"), () => Ref.set(released, true))

    const exit = yield* Effect.scoped(
      Effect.gen(function*() {
        yield* resource
        return yield* Effect.fail("boom")
      })
    ).pipe(Effect.exit)

    assert.isTrue(Exit.isFailure(exit))
    assert.isTrue(yield* Ref.get(released))
  }))
```

## A schema round trip as a property

```ts
import { assert, it } from "@effect/vitest"
import { Effect, Schema } from "effect"

const Payload = Schema.Struct({
  id: Schema.Int,
  tags: Schema.Array(Schema.String),
  at: Schema.DateTimeUtcFromString
})

const encode = Schema.encodeEffect(Payload)
const decode = Schema.decodeEffect(Payload)

it.effect.prop("decode(encode(x)) is x", [Payload], ([value]) =>
  Effect.gen(function*() {
    const roundTripped = yield* decode(yield* encode(value))
    assert.deepStrictEqual(roundTripped, value)
  }))
```
