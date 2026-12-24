# JSDoc on exports

Read this before writing or changing a JSDoc block that says more than `@internal`. Which exports need one is in
[Exports](SKILL.md#exports).

## Block order

1. **First paragraph.** One short sentence, about 10 to 20 words, on what the export does or is. A function opens with a
   present-tense verb ("Creates", "Returns"). A value, type or class opens with a noun phrase.
2. **Sections**, each only when it earns its place, in this order: `**When to use**`, `**Details**`, `**Gotchas**`.
3. **Examples**, each headed `**Example** (Title)` with one code fence.
4. **Tags**, last.

Most blocks are the first paragraph alone.

## When a section earns its place

| Section | Add it when | It holds |
| --- | --- | --- |
| When to use | A caller has to choose between this and something else | The situation that calls for this one, and what to use otherwise |
| Details | The contract has parts neither the name nor the types show | Defaults, units, order, caching, what is read or written |
| Gotchas | A reasonable caller would get it wrong | The concrete trap, what happens, and what to do instead |
| Example | Usage is not obvious from the signature | The smallest complete call, with its result |

A section that repeats the first paragraph or the signature is removed, not shortened.

## Tags

- Never write `@param` or `@returns` to repeat a name or a type. Put what the types cannot say, such as a unit or an
  allowed range, in the prose.
- Write `@throws` for each error a caller may need to handle: the types cannot show it.
- Write `@see` only for a real alternative, and say how it differs: `@see {@link findUser} when a missing user is
  expected`.
- Write `@deprecated` with what to use instead, and `@default` on an optional property that has one.
- Write `@internal` on an export that is not for consumers of the package.
- Write `@category`, `@since` and `@stability` only where the repository publishes an API reference that uses them.

## Examples

- Import from the path a consumer imports from, and show results as `// => value`.
- Run the example before you keep it. Where the repository has a doctest setup, write the fence the way that setup
  collects it, so it keeps running.

## Module comments

Start a file with a module comment only when the file has a purpose or a rule that no single export shows, such as what
belongs in it or how its exports work together. One short paragraph, then the constraints. Never list the exports.

## Other declarations

A property of an exported type gets a one-line block when its name and type leave out something a caller needs, such as
a unit, a default or what `undefined` means. An overload gets its own block only when it behaves differently.

## Worked example

````ts
/**
 * Splits a list into consecutive batches of at most `size` items.
 *
 * **When to use**
 *
 * Use when a remote call limits how many items it takes at once. To group items by a key, use {@link groupBy}.
 *
 * **Details**
 *
 * Keeps the input order. The last batch holds the remainder, and an empty list gives no batches.
 *
 * **Gotchas**
 *
 * Batches hold the same item objects as the input, so changing an item in a batch changes it in the input too.
 *
 * **Example** (Send in pairs)
 *
 * ```ts
 * import { batch } from "@acme/lists"
 *
 * batch([1, 2, 3], 2) // => [[1, 2], [3]]
 * ```
 *
 * @throws RangeError when `size` is not a positive integer.
 */
export function batch<A>(items: ReadonlyArray<A>, size: number): Array<Array<A>> {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError(`size must be a positive integer, got ${size}`)
  }
  const batches: Array<Array<A>> = []
  for (let start = 0; start < items.length; start += size) {
    batches.push(items.slice(start, start + size))
  }
  return batches
}

/** Largest batch the import endpoint accepts. */
export const maxImportBatch = 500
````

The function has every section because each one answers a question its signature leaves open. The constant needs one
line.
