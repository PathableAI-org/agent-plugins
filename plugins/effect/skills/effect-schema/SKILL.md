---
name: effect-schema
description: Use when defining or changing Effect v4 Schemas (Schema from "effect"): domain models, tagged errors, API and database payloads, configuration shapes, branded types, decoding untrusted input, transformations, JSON, defaults, or JSON Schema and Standard Schema output. Covers the v4 Schema API, which differs heavily from v3 and from Zod.
---

# Effect v4 Schema

A `Schema<Type, Encoded>` describes a value twice: the typed value your code uses (`Type`) and its external form
(`Encoded`, such as a JSON string or a wire object). Decoding turns untrusted `Encoded` data into a checked `Type`;
encoding turns a `Type` back into its external form. Use Schema wherever data crosses a trust boundary: requests,
responses, files, queues, environment, database rows, third-party callbacks.

**The repository wins.** Follow the project's conventions for where decoding happens and how errors are mapped.

**v4 Schema is not v3 Schema.** Constructors take arrays, filters are `check(...)`, decoding functions are renamed,
and transformations are built differently. If an example writes `Schema.Literal("a", "b")`, `Schema.Union(A, B)`,
`Schema.filter`, `Schema.transform` or `ParseResult`, it is v3; see the `effect-v3-to-v4` skill. The full guide is
`packages/effect/SCHEMA.md` in the Effect repository and the `/docs/v4/schema/` pages on effect.website; use the
`effect-lookup` skill to read the section you need for your installed version. `examples.md` has worked examples
that type-check.

## Rules

- **Describe the shapes you accept, not the checks you run.** A union of exact structs decoded once is clearer and
  safer than a chain of `typeof` and `Array.isArray` checks. Never cast untrusted data, and do not hand-write type
  guards that a schema can express.
- **Decode once, at the boundary.** Values already decoded do not need decoding again further in.
- **Inside effects, use the effect-returning API**: `Schema.decodeUnknownEffect(S)(input)` fails with a typed
  `SchemaError`. Do not wrap `decodeUnknownSync` (which throws) in `Effect.try`; that turns a typed error into an
  unknown one. Use `decodeUnknownSync` only for non-Effect callers, and build the decoder once, outside hot paths.
- **Build decoders once and reuse them** (`const decodeUser = Schema.decodeUnknownEffect(User)`).
- **Unknown keys are ignored by default.** Pass `{ onExcessProperty: "error" }` as the decode options when extra
  fields must be rejected.
- **Map `SchemaError` into your own error** at the boundary, keeping enough detail to diagnose (unless the input is
  sensitive), rather than leaking it through domain code.

## Building blocks

| Need                          | v4 API                                                                                 |
| ----------------------------- | -------------------------------------------------------------------------------------- |
| Primitives                    | `Schema.String`, `Number`, `Finite` (no NaN/Infinity), `Int`, `Boolean`, `BigInt`, `Unknown`, `Null`, `Undefined` |
| Literals                      | `Schema.Literal("a")`, `Schema.Literals(["a", "b"])`                                    |
| Objects                       | `Schema.Struct({ ... })`; tagged: `Schema.TaggedStruct("Tag", { ... })`                  |
| Optional fields               | `Schema.optionalKey(S)` (may be absent), `Schema.optional(S)` (absent or `undefined`)   |
| Nullable                      | `Schema.NullOr(S)`, `UndefinedOr(S)`, `NullishOr(S)`                                     |
| Arrays, tuples, records       | `Schema.Array(S)`, `NonEmptyArray(S)`, `Tuple([A, B])`, `Record(Key, Value)`             |
| Unions                        | `Schema.Union([A, B])`; tagged: `Schema.TaggedUnion({ A: {...}, B: {...} })`            |
| Constraints                   | `S.check(Schema.isMinLength(1), Schema.isMaxLength(50))`, `isPattern(re)`, `isInt()`, `isBetween(...)`, `isUUID()`; custom: `Schema.makeFilter(pred)` |
| Narrowing to a subtype        | `Schema.refine(refinement)`                                                              |
| Nominal types                 | `Schema.String.pipe(Schema.brand("UserId"))` (type-only; add checks for validation)     |
| Classes                       | `Schema.Class<Self>("Id")({ ... })`, `Schema.TaggedClass`, `Schema.TaggedError`         |
| Opaque type over a struct     | `Schema.Opaque<Self>()(Schema.Struct({ ... }))`                                          |
| Effect data types             | `Schema.Option(S)`, `OptionFromNullOr(S)`, `Redacted(S)`, `Duration`, `DateTimeUtc`, `Date`, `Defect()` |
| Strings to values             | `Schema.NumberFromString`, `FiniteFromString`, `DateFromString`, `DateTimeUtcFromString`, `fromJsonString(S)` |
| Defaults when constructing    | `S.pipe(Schema.withConstructorDefault(Effect.succeed(v)))`                               |
| Defaults when decoding        | `S.pipe(Schema.withDecodingDefault(Effect.succeed(encodedV)))` (and the `Key` / `Type` variants) |
| Custom transformation         | `From.pipe(Schema.decodeTo(To, SchemaTransformation.transform({ decode, encode })))`     |
| Fallible transformation       | `Schema.decodeTo(To, { decode: SchemaGetter.transformEffect(...), encode: ... })`        |

Get the TypeScript types with `typeof S.Type` and `typeof S.Encoded` (a class is its own `Type`).

## Decoding and encoding

| Function                                   | Returns                                    | Use when                                |
| ------------------------------------------ | ------------------------------------------ | --------------------------------------- |
| `Schema.decodeUnknownEffect(S)(u)`         | `Effect<Type, SchemaError, R>`             | inside Effect code (default)            |
| `Schema.decodeEffect(S)(encoded)`          | same, input already typed as `Encoded`     | the input is typed but not yet checked  |
| `Schema.decodeUnknownExit(S)(u)`           | `Exit<Type, SchemaError>`                  | synchronous, no throwing                |
| `Schema.decodeUnknownOption(S)(u)`         | `Option<Type>`                             | you only need "valid or not"            |
| `Schema.decodeUnknownSync(S)(u)`           | `Type`, throws on failure                  | non-Effect callers only                 |
| `Schema.is(S)(u)`                          | `u is Type`                                | type guard for already-decoded values   |
| `Schema.encodeEffect(S)(value)` and friends | the `Encoded` form                        | writing to the wire or storage          |

Decoding can need services if a transformation or filter is effectful; those appear in `R`.

## Classes and errors

- `Schema.Class<Self>("Id")({ fields })` gives a class with a validating constructor (`new User({ ... })`), so values
  can only be built valid. Prefer it for domain entities that have behaviour or identity; prefer `Schema.Struct` for
  plain data shapes and payloads.
- `Schema.TaggedError<Self>()("Tag", { fields })` defines a yieldable, serialisable error with a `_tag`. Use
  `Schema.Defect()` for a field that holds an unknown thrown value.
- `Schema.TaggedClass` adds a `_tag` to a class, which pairs well with `Schema.Union` and `Match`.

## Interop and derived artefacts

- `Schema.toStandardSchemaV1(S)` for libraries that accept Standard Schema (form libraries, tRPC, and so on).
- `Schema.toJsonSchemaDocument(S)` for JSON Schema (Draft 2020-12). The Effect decoder stays the final authority;
  JSON Schema is an approximation.
- `Arbitrary` from `effect` (and `it.effect.prop` in `@effect/vitest`) generates test inputs from a schema; see the
  `effect-testing` skill.
- `Schema.toEquivalence`, `Schema.toFormatter` derive equality and pretty-printing.
- `effect/schema/Model` (`Model.Class`) derives database, insert, update and JSON variants of one model for use with
  `effect/sql`; it is marked unstable.

## Common mistakes

- `Schema.Date` expects a `Date` in v4. To parse an ISO string, use `Schema.DateFromString` (or
  `DateTimeUtcFromString` for `DateTime.Utc`).
- `Schema.Number` accepts `NaN` and `Infinity`; use `Schema.Finite` (or `Int`) for ordinary numbers.
- `positive`/`nonNegative` filters were removed; use `Schema.isGreaterThan(0)`, `isGreaterThanOrEqualTo(0)`.
- `Schema.Struct({})` accepts any non-nullish value.
- Calling `.annotations(...)` (v3) instead of `.annotate(...)`.
- Matching on `SchemaError` message text. Inspect the issue structure (`SchemaIssue`) if you must branch on why
  decoding failed.
