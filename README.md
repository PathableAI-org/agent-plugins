# agent-plugins

PathAble's Claude Code plugin marketplace (`pathable`). Each plugin lives in its own folder under `plugins/` and gets an entry in `.claude-plugin/marketplace.json`. Today it has one plugin, `pathable-context`. Its skill tells agents when to read
PathAble's Notion entry page ("PathAble: context for agents"), how to choose between project and company
memory, and how to propose company knowledge for review instead of editing it.

The knowledge itself lives in Notion. This repo only holds the rules for using it.

## Install (personal claude.ai plan)

1. Make sure the Notion connector is connected on your claude.ai account.
2. On claude.ai, add this repo as a plugin marketplace (or upload the `plugins/pathable-context` folder),
   then enable `pathable-context`. It syncs to cloud sessions, the desktop app and the CLI.
3. From the CLI instead: `claude plugin marketplace add PathableAI-org/agent-plugins`
   then `claude plugin install pathable-context@pathable`.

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
Read it before substantial work. Agents may only propose changes (Agent inbox, Proposed decisions,
suggested edits); never edit authoritative pages. Never copy private Notion content into this repo
without human approval. If Notion isn't reachable, say so and ask instead of guessing.
```

Keep these pointers free of private details: repos may be public.
