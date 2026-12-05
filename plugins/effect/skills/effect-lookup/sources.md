# Effect sources: where things are and how to query them

`<pkg>` is the installed `effect` package directory and `<version>` its version (see step 1 of `SKILL.md`).

## The installed package

| Path                    | What it is                                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `<pkg>/AGENTS.md`       | The official agent guide, generated from the repository's `ai-docs`. Same text as `CLAUDE.md`. |
| `<pkg>/ai-docs/src/`    | Example corpus, numbered by topic (list below). Each `.ts` file opens with a `@title` JSDoc.   |
| `<pkg>/src/*.ts`        | Core modules (`Effect.ts`, `Layer.ts`, `Schema.ts`, `Stream.ts`, …) with full JSDoc.           |
| `<pkg>/src/<area>/*.ts` | Subpath modules: `http`, `http-api`, `sql`, `cli`, `ai`, `rpc`, `cluster`, `workflow`, …       |
| `<pkg>/src/testing/`    | `TestClock`, `TestConsole`, `TestSchema`.                                                      |
| `<pkg>/dist/**/*.d.ts`  | Compiled declarations, if you need exactly what the compiler sees.                             |

The `ai-docs/src` topics: `01_effect` (basics, schema, services, errors, resources, running, pubsub), `03_stream`,
`04_integration` (`ManagedRuntime` with a web framework), `05_batching`, `06_schedule`, `07_datetime`,
`08_observability`, `09_testing`, `10_predicate`, `40_sql`, `50_http-client`, `51_http-server` (HttpApi),
`52_graphql`, `60_child-process`, `70_cli`, `71_ai`, `80_cluster`, `90_ui`. Files in a `fixtures` folder are
supporting code for the examples.

Other first-party packages ship `src/` too. Find them the same way, for example
`node -p "require('path').dirname(require.resolve('@effect/vitest/package.json'))"`.

## The Effect repository

`https://github.com/Effect-TS/effect` is the v4 monorepo (v4 was developed in `Effect-TS/effect-smol`, which is now
history only). Each release is tagged per package, for example `effect@4.2.0`. Fetch the tag that matches your
installed version into a cache directory outside the project, and treat it as read-only reference:

```sh
V=$(node -p "require('effect/package.json').version")
DIR="${XDG_CACHE_HOME:-$HOME/.cache}/effect-src/effect@$V"
[ -d "$DIR" ] || git clone --quiet --depth 1 --branch "effect@$V" https://github.com/Effect-TS/effect "$DIR"
```

If the project vendors the repository (some teams keep it under `repos/effect` as a git subtree), use that copy and
check which commit it is at before trusting it for your version.

What the repository has that the package does not:

| Path                                                                                  | Use it for                                                                                                                                    |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `MIGRATION.md`                                                                        | Overview of v3 → v4: packaging, versioning, stability tiers, links to every guide.                                                            |
| `migration/*.md`                                                                      | Focused guides: services, cause, error handling, forking, yieldable, fiber keep-alive, layer memoization, FiberRef, runtime, scope, equality, generators, schema. |
| `migration/v3-to-v4.md`                                                               | Generated rename map for every v3 import and export (17k lines; grep it, do not read it).                                                    |
| `packages/effect/SCHEMA.md`                                                           | The complete Schema guide (large; read the section you need).                                                                                 |
| `packages/effect/CONFIG.md`, `HTTPAPI.md`, `OPTIC.md`, `ARBITRARY.md`, `MCP.md`       | Long-form guides for `Config`, `HttpApi`, `Optic`, `Arbitrary` and the MCP server.                                                           |
| `packages/*/test/`, `packages/effect/typetest/`                                       | Real usage and type-level expectations for almost every API.                                                                                  |
| `packages/effect/CHANGELOG.md`                                                        | What changed in each release, when an API appeared or changed behaviour.                                                                      |
| `packages/{platform,sql,ai,atom,opentelemetry,vitest}/…`                              | Source for the separate packages.                                                                                                             |

Useful greps:

```sh
rg -n '`Effect\.catchAll`' "$DIR/migration/v3-to-v4.md"        # what replaced a v3 API
rg -n '^### `effect/Stream`' "$DIR/migration/v3-to-v4.md"       # jump to a module's section
rg -ln 'Layer.provideMerge' "$DIR/packages/effect/test"         # tests that exercise an API
rg -n '^## ' "$DIR/packages/effect/SCHEMA.md"                   # the Schema guide's sections
```

Without a clone, the same files are at `https://raw.githubusercontent.com/Effect-TS/effect/effect@<version>/<path>`.

## effect.website

The v4 documentation is under `https://effect.website/docs/v4/`. Its source is the
`apps/web/src/content/docs/v4/` folder of `https://github.com/Effect-TS/website`, so a page at
`/docs/v4/error-management/retrying` is the file `error-management/retrying.mdx`.

- **Markdown of any docs page:** append `.md`, for example
  `https://effect.website/docs/v4/requirements-management/layers.md`. Prefer this to fetching the HTML page.
- **Search:** `https://effect.website/api/search?query=<terms>` returns JSON. Each hit has `kind`
  (`documentation`, `api-reference`, `blog`), `version`, `href` and matching `chunks` with snippets and, for API
  reference hits, the signature. Ignore hits whose `version` is not `v4`.
- **API reference:** `https://effect.website/docs/v4/api/<package>/<Module>`, for example
  `/docs/v4/api/effect/Context` or `/docs/v4/api/effect/http/HttpClient`. Generated from the same JSDoc as `<pkg>/src`.
- **Onboarding path:** `/docs/v4/onboarding` lists the recommended reading order for people new to Effect.

Docs sections (folder names): `getting-started`, `error-management`, `requirements-management` (services, layers,
memoization, default services), `resource-management`, `concurrency`, `stream`, `sink`, `schema`, `scheduling`,
`state-management`, `observability`, `data-types`, `caching`, `batching`, `configuration`, `runtime`, `platform`,
`testing`, `code-style`, `behaviour`, `trait`.

The site documents the latest release. Pages under `/docs/v3/`, and blog posts from before the v4 beta, are v3.

## The language service

`@effect/language-service` (source: `https://github.com/Effect-TS/language-service`) is a TypeScript plugin that adds
Effect-specific diagnostics, quick fixes and refactors. For TypeScript 7 and later the equivalent is `@effect/tsgo`.
If the project has it installed, its CLI is also a lookup tool:

```sh
npx effect-language-service overview --project tsconfig.json          # services, layers and errors the project defines
npx effect-language-service layerinfo --file src/app.ts --name AppLayer  # what a layer provides and needs, with a suggested composition order
npx effect-language-service diagnostics --project tsconfig.json        # Effect diagnostics without patching tsc
npx effect-language-service quickfixes --file src/foo.ts               # diagnostics that have fixes, with the diffs
```

Run it from the workspace that has it installed, so it uses the project's TypeScript. Plain `tsc` does not run the
plugin's diagnostics, so a clean `tsc` does not mean a clean language-service run.

## Other places

- Effect Discord (`https://discord.gg/effect-ts`) and GitHub issues on `Effect-TS/effect`: real answers, but check
  the date and version of anything you find.
- `https://github.com/Effect-TS/website` blog posts under `apps/web/src/content/blog/`: monthly v4 recaps explain why
  APIs changed.
