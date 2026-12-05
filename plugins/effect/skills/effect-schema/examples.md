# Effect v4 Schema examples

Each block type-checks against `effect@4.2.0`. Check names against your installed version with the `effect-lookup`
skill.

## A request payload decoded at the boundary

```ts
import { Effect, Schema } from "effect"

export const UserId = Schema.String.check(Schema.isUUID()).pipe(Schema.brand("UserId"))
export type UserId = typeof UserId.Type

export const CreateUser = Schema.Struct({
  email: Schema.String.check(Schema.isPattern(/^[^@\s]+@[^@\s]+$/)),
  name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  role: Schema.Literals(["admin", "member"]),
  // May be absent; never `undefined`.
  nickname: Schema.optionalKey(Schema.String),
  invitedBy: Schema.optionalKey(UserId)
})
export type CreateUser = typeof CreateUser.Type

export class InvalidRequest extends Schema.TaggedError<InvalidRequest>()("InvalidRequest", {
  message: Schema.String
}) {}

// Built once, reused per request.
const decodeCreateUser = Schema.decodeUnknownEffect(CreateUser)

export const parseCreateUser = Effect.fn("parseCreateUser")((body: unknown) =>
  decodeCreateUser(body, { onExcessProperty: "error" }).pipe(
    Effect.mapError((error) => new InvalidRequest({ message: error.message }))
  )
)
```

## A tagged union of events from JSON

```ts
import { Effect, Schema } from "effect"

export const Event = Schema.Union([
  Schema.TaggedStruct("Signup", { userId: Schema.String, at: Schema.DateTimeUtcFromString }),
  Schema.TaggedStruct("Purchase", { userId: Schema.String, amountCents: Schema.Int })
])
export type Event = typeof Event.Type

// Parse JSON text and validate the result in one step.
export const decodeEvent = Schema.decodeUnknownEffect(Schema.fromJsonString(Event))

export const describe = (event: Event): string => {
  switch (event._tag) {
    case "Signup":
      return `signup ${event.userId}`
    case "Purchase":
      return `purchase ${event.amountCents}`
  }
}

export const program = decodeEvent(`{"_tag":"Purchase","userId":"u1","amountCents":250}`).pipe(
  Effect.map(describe)
)
```

## A class with a validating constructor and a default

```ts
import { Effect, Schema } from "effect"

export class Account extends Schema.Class<Account>("Account")({
  id: Schema.String,
  balanceCents: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  tags: Schema.Array(Schema.String).pipe(Schema.withConstructorDefault(Effect.succeed([])))
}) {
  get isEmpty(): boolean {
    return this.balanceCents === 0
  }
}

// Throws if invalid: construct only from values you already trust.
export const account = new Account({ id: "a1", balanceCents: 0 })
```

## A custom transformation

```ts
import { Schema, SchemaTransformation } from "effect"

// "on" | "off" on the wire, boolean in code.
export const Toggle = Schema.Literals(["on", "off"]).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (literal) => literal === "on",
      encode: (enabled) => (enabled ? "on" : "off")
    })
  )
)

export const enabled = Schema.decodeUnknownSync(Toggle)("on") // true
export const wire = Schema.encodeSync(Toggle)(false) // "off"
```

## A cross-field check reported at a path

```ts
import { Schema } from "effect"

export const PasswordChange = Schema.Struct({
  password: Schema.String.check(Schema.isMinLength(12)),
  confirm: Schema.String
}).check(
  Schema.makeFilter((value) =>
    value.password === value.confirm
      ? undefined
      : { path: ["confirm"], issue: "passwords must match" }
  )
)
```
