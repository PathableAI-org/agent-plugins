# agent-plugins

PathAble's Claude Code plugin marketplace (`pathable`). Each plugin lives in its own folder under `plugins/` and gets an entry in `.claude-plugin/marketplace.json`.

| Plugin | What it gives agents |
| --- | --- |
| `pathable-context` | When to read PathAble's Notion entry page ("PathAble: context for agents"), how to choose between project and company memory, and how to keep company knowledge up to date. The knowledge itself lives in Notion; this plugin only holds the rules for using it. |
| `pathable-engineering` | Engineering practice shared across PathAble repositories. Its skills are the source of truth for that practice: `verification-principles` (why we verify the way we do), `plan-verification` (what evidence a change needs) and `review-evidence` (whether a test or a pull request's evidence means anything). |

## Rules for plugin content

- A plugin is self-contained. Skills never link to files in other repositories or to Notion pages; they may only
  refer to other skills by name and to files inside their own plugin. (`pathable-context` predates this rule and
  still names its Notion entry page.)
- Project repositories point at these skills, not the other way round. A project keeps only what is specific to it
  (its tools, channels, formats and commands) and links here for the shared practice.
- Shared skills tell agents to follow a repository's own guidance where it is more specific.

## Install (personal claude.ai plan)

1. Make sure the Notion connector is connected on your claude.ai account.
2. On claude.ai, add this repo as a plugin marketplace (or upload the `plugins/pathable-context` folder),
   then enable `pathable-context`. It syncs to cloud sessions, the desktop app and the CLI.
3. From the CLI instead: `claude plugin marketplace add PathableAI-org/agent-plugins`
   then `claude plugin install pathable-context@pathable`.

## Enable in a repo

Add the marketplace and the plugins a repo needs to its `.claude/settings.json`, so every session in that repo gets
them:

```json
{
  "extraKnownMarketplaces": {
    "pathable": { "source": { "source": "github", "repo": "PathableAI-org/agent-plugins" } }
  },
  "enabledPlugins": { "pathable-engineering@pathable": true }
}
```

## Pointer for each repo

Add this to a repo's `CLAUDE.md`:

```
For company-wide context (who PathAble is, principles, decisions, what may be public),
use the pathable-context skill. Keep facts about this repo in this repo.
If Notion isn't reachable, say so and ask instead of guessing.
```

And this to `AGENTS.md` (for Codex and other harnesses without the plugin):

```
Company-wide context for PathAble lives in Notion: "PathAble: context for agents" in the Pathable teamspace.
Read it before substantial work. Agents may write to "Company knowledge" and the Decision log directly, but only suggest
changes to the core (entry page, principles). Never copy private Notion content into this repo
without human approval. If Notion isn't reachable, say so and ask instead of guessing.
```

Keep these pointers free of private details: repos may be public.
