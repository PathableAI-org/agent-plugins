---
name: effect-lookup
description: Use before writing or reviewing Effect code whenever you are unsure of an API's name, signature, options or behaviour, when a type error mentions an Effect type, or when your memory of Effect might be v3. Shows how to find the answer for the installed Effect version, in which order to trust sources, and the exact commands for each source.
---

# Looking things up in Effect

Effect v4 renamed, moved or removed a large part of the v3 API, and most Effect code on the internet and in model
training data is v3. Your memory of an Effect API is a hypothesis, not a fact. Check every API you are not certain
of before you use it, and check it against the version the project actually installs.

**The repository wins.** If the project has its own Effect guide, conventions, lint rules or a vendored copy of the
Effect source, follow those first; this skill fills the gaps. Repository rules that are stricter than upstream
examples (for example on error identifiers or where configuration is read) still apply when an upstream example does
something else.

## 1. Find the installed version

Run this from the workspace package that imports Effect, not the monorepo root, because pnpm workspaces can resolve
different copies:

```sh
node -p "require('effect/package.json').version"
node -p "require('path').dirname(require.resolve('effect/package.json'))"
```

The second command prints the package directory, which you need below. If it fails, read the version from the
lockfile or the `effect` catalog in `pnpm-workspace.yaml`. Every first-party package (`@effect/platform-node`,
`@effect/vitest`, `@effect/sql-*`, `@effect/ai-*`, `@effect/opentelemetry` and so on) shares the `effect` version
number in v4; a mismatch between them is a bug to report, not something to work around.

If the major version is 3, stop: this plugin is for v4. Use the project's own guidance and the v3 docs instead.

## 2. Search in this order

Use the first source that answers the question. Later sources are for gaps, and each is less tied to your version.

1. **The project's own code.** How do existing services, layers, errors and tests in this repository do it? Match
   them unless they are wrong.
2. **The installed package** (version-exact, works offline). The published `effect` package ships its agent guide,
   its example corpus and its TypeScript source:
   - `<pkg>/AGENTS.md`: the official agent guide (the repository's `LLMS.md`). Read it once per task; it is short.
   - `<pkg>/ai-docs/src/`: commented, runnable examples by topic. The guide links to them.
   - `<pkg>/src/**/*.ts`: the source with full JSDoc, including `@since`, `@stability` and usually an example for
     every export. Signatures here are the truth.
3. **The Effect repository at the matching tag**, for what the package does not ship: the long-form guides, the
   migration guides and the tests. See `sources.md` for how to fetch it and what is where.
4. **effect.website**: the v4 docs, the API reference and a search endpoint. Good for concepts and narrative; it
   tracks the latest release, which may differ from yours.
5. **Wider search** (issues, Discord, blogs) only as a last resort, and treat anything without a version as v3.

`sources.md` lists every source with paths, URLs and commands.

## 3. Search the package, not just your editor's index

Search tools that respect `.gitignore` skip `node_modules`, so a search of the project can wrongly report that an API
does not exist. Pass the package path explicitly:

```sh
PKG=$(node -p "require('path').dirname(require.resolve('effect/package.json'))")
rg -n "^export const catchTag\b" "$PKG/src/Effect.ts"          # is it exported, and how is it typed?
rg -n -B40 "^export const catchTag\b" "$PKG/src/Effect.ts"      # its JSDoc, examples and @stability
rg -ln "Layer.effect\(" "$PKG/ai-docs/src"                      # worked examples that use it
ls "$PKG/src" "$PKG/src/http"                                   # which modules exist
```

Module names map to files: `import { Schema } from "effect"` is `src/Schema.ts`; `effect/http/HttpClient` is
`src/http/HttpClient.ts`. Platform and driver packages work the same way (`@effect/platform-node` has
`src/NodeRuntime.ts` and so on).

## 4. Read the stability tag

Every module and directly importable export declares `@stability` in its JSDoc:

- `stable` or no tag: strict semver.
- `unstable`: new features in patches, breaking changes in minors. This covers `effect/http`, `effect/http-api`,
  `effect/sql`, `effect/cli`, `effect/ai`, `effect/rpc`, `effect/cluster`, `effect/workflow`, `effect/observability`,
  `effect/schema` (the `Model`/`VariantSchema` modules) and the other subpath modules, plus every package other than
  `effect`.
- `experimental`: breaking changes in any patch (for example `effect/ui`).

When you rely on an unstable or experimental API, say so in your summary, because an upgrade can break it.

## 5. Confirm before you finish

A lookup is not done until the code type-checks against the installed package. Run the project's type check (and
its Effect diagnostics, if it has the language service; see the `effect-v4` skill). If the compiler disagrees with a
doc page, the compiler is right for this version.

## When sources disagree

- Installed source beats everything for signatures and behaviour.
- A guide or doc page that shows `Context.Tag`, `Effect.Service`, `Either`, `catchAll`, `Effect.fork` or
  `@effect/platform` imports is v3. Do not copy it; find the v4 name in the installed source or the rename
  map (`migration/v3-to-v4.md`, see `sources.md`).
- The website and the repository's `main` branch can be ahead of your version. If an API exists there but not in
  your installed `src`, it is newer than your version: do not use it, and mention that an upgrade would provide it.
- If nothing answers the question, say what you checked and what is still unknown. Do not invent an API.
