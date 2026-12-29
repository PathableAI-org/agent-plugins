---
name: claims-in-typescript
description: Use when a TypeScript type protects a claim, with or without a spec, such as an order between steps or a value that never changes, or when writing, changing or reviewing the type test that goes with it. claim-coverage decides whether a type is the right protection; claims-in-vitest covers tests that run.
---

# Protecting a claim with a TypeScript type

[claim-coverage](../claim-coverage/SKILL.md) says when a claim is covered and when a type is the right protection. This
skill says how to write that type and the type test that goes with it. The repository's own conventions win, starting
with the `## Tests` section of `.agents/planning.md`. Where this skill and the documentation of the installed TypeScript
version differ, the documentation wins.

## Cite the claim

[Citations](../claim-coverage/SKILL.md#citations) says what to cite. On the type, the claim ID goes in the comment on its
declaration. In the type test, it goes in the test's title, or beside each refusal when no test runner reports the file.

```ts
// parcel.ts
declare class Weighed { private readonly weighed: true } // a mark for the compiler only; not exported

/** A parcel that `weigh` accepted. SHIP-2: only a weighed parcel is shipped. */
export type WeighedParcel = Parcel & Weighed

export function weigh(parcel: Parcel): WeighedParcel { /* ... */ }
export function ship(parcel: WeighedParcel): void { /* ... */ }
```

```ts
// parcel.test-d.ts: checked by the compiler, never run
declare const parcel: Parcel

ship(weigh(parcel))
// @ts-expect-error SHIP-2: a parcel that was not weighed is refused
ship(parcel)
// @ts-expect-error SHIP-2: a changed copy of a weighed parcel is refused
ship({ ...weigh(parcel), id: 'other' })
```

A test runner that reports type tests needs these lines inside a test. Vitest fails a type test file that has none.

## What it protects best

- **The order of steps:** a later step accepts only what the earlier step returns.
- **A value that stays fixed:** a type with no way to change it.
- **States that never go together:** a union with one member for each allowed state.

What a type leaves open needs a test that runs:

- **Two types with the same shape are the same type.** A step's result needs a mark that the input lacks
  and other files can't write. Use a private member of a class, as above. A property whose key is an unexported symbol
  is weaker: a spread copies it, so a changed copy of the result still counts as one.
- **A cast gets past it.** `as`, and any value of type `any`, reach the later step unchecked. Keep the one cast that
  makes the type inside the function that earns it, and search for others. `Object.assign` onto a marked value also
  keeps the mark.
- **It is gone at run time.** Data from outside is not checked by its type. The function that makes the type has to
  check it, and a test shows that it does.
- **`readonly` stops writes through that name only.** The compiler accepts a `readonly` property where a writable one is
  expected, so the same object may still change through another name.

## Cover many inputs

A type holds for every value, so there is nothing to generate. List the ways into the protected step instead, and refuse
each in the type test: the input of the earlier step, the result of each other step, a value of the right shape
built by hand, and a changed copy of a value the earlier step returned.

## Write the type test

- **Pair each refusal with the allowed use,** written with the same names. `@ts-expect-error` accepts any error on the
  next line, a misspelt name included, and the allowed use fails when a name is wrong.
- **One refusal for each directive,** with the refused expression on the one line below it.
- **Never use `@ts-ignore`,** which stays silent when the error goes away.
- **Where the repository bans the directive,** state the refusal as a type:

  ```ts
  type ShipAccepts<T> = [T] extends [Parameters<typeof ship>[0]] ? true : false
  export const weighedIsAccepted: ShipAccepts<WeighedParcel> = true
  export const unweighedIsRefused: ShipAccepts<Parcel> = false // SHIP-2
  ```

- **The compiler has to read the file.** Confirm that the type check the repository runs on every change includes it. A
  test runner that strips types never reports a type error. Vitest checks types only with `--typecheck`, and by default
  only in files named like `*.test-d.ts`.

## See it fail

1. Take the directive away for one run of the type check, and read the error. It has to be the refusal the claim is
   about, not a misspelt name or a missing import. Put the directive back.
2. Loosen the type the way a later change might: make the mark optional, widen the parameter to the earlier
   type, or replace the type with `any`. Run the type check.
3. The type test has to fail, with `Unused '@ts-expect-error' directive` or, in the form without it, `Type 'false' is
   not assignable to type 'true'`. Undo the change.

## Before the code exists

TypeScript has no mark for a type test that is expected to fail, so the type test lands with the code that keeps the
order, which here is the type itself. `@ts-expect-error` is the assertion, not such a mark: leave it in place when the
code is built. Vitest's `test.fails` has no effect on a type test either.

Neither the type nor its type test needs behaviour. A change that delivers tests ahead of the behaviour may include the
type, the signatures that use it and the type test, and they protect the order from then on. The claim stays pending
while a part of it rests on code that is not built, such as the check inside the function that makes the type.
