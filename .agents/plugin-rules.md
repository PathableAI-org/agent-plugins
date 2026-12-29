# Rules for plugin content

Apply these to every file under `plugins/`.

## Self-contained

- A plugin never links to or names a file in another repository, and never links to a Notion page. It may name other
  skills and agents by their plugin-qualified name and link to files inside its own plugin.
  (`pathable-context` names its Notion entry page by title; that is the one exception.)
- A shared skill never names a consumer repository, its paths or its tools. Where a repository needs its own rule, the
  skill tells the agent to read the repository's guidance, or names a convention file every consumer creates, such as
  `.agents/orchestration.yml` or `.agents/planning.md`.
- A shared skill tells agents to follow a repository's own guidance where that guidance is more specific.

## Written for agents

- State each rule directly, in the present tense. Leave out history: what the rule used to be, who decided, which
  pull request changed it. Those go in the pull request body.
- Leave reasons out unless an agent needs the reason to apply the rule to a case the text does not name.
- One rule lives in one file. Other files link to it rather than restate it, so the two never drift.
- Links inside a plugin use relative paths, with heading anchors that exist.
- A new or changed sentence that states a rule, rather than a step, reads as a rule or as advice: no "should",
  "shall", "can" or emphasis words such as "always" (checks 5 to 7 in
  [rule-writing](../plugins/requirements/skills/rule-writing/pairs.md)). A present-tense statement counts as a rule;
  "may" and "need not" mark advice. Steps stay imperative. Existing text changes only when a task touches it.

## Skills and agents

- A skill's `description` says when to use it, in one sentence an agent can match to a task, and does not overlap
  another skill's trigger without saying which wins.
- A skill an agent should never invoke directly, such as a role skill, sets `user-invocable: false`.
- An agent definition holds only what the agent needs that its preloaded skills do not, and names its core marker when
  it plays an orchestrate role.
- `README.md` names every plugin, every agent and every skill in backticks, except a skill that sets
  `user-invocable: false`. A new or renamed one gets its row updated in the same pull request.

### Size budget

The budget is in bytes as a stand-in for tokens, at about four bytes a token. After compaction Claude Code keeps only
the first 5,000 tokens of each skill it re-attaches, and a file read with Read is not re-attached at all.

- A `SKILL.md` is at most 16 KB (16,384 bytes), about 4,000 tokens.
- A reference file, any file other than a `SKILL.md` that a `SKILL.md` or another reference file links, is at most
  20 KB (20,480 bytes). Under its title it has one line that says when to read it.
- A `SKILL.md` holds what every run of the skill needs. What only some runs need goes in a reference file that the
  step, or the profile value, that needs it links.
- A skill links into another skill's folder only for that skill's `SKILL.md` or for a shared reference. Where it needs
  one fact from another skill, it names that skill and the heading. This narrows "Other files link to it" under [Written
  for agents](#written-for-agents) for links across skills.
- A shared reference is a reference file that another skill links. Before its first `##` heading it has one sentence in
  the form ``Shared by the `first`, `second` and `third` skills.`` that names every skill with a link to it, its own
  skill included. It may also name a skill that uses the file without a link to it. Links from agent definitions do not
  count.
- A skill may link to an agent's definition for the reply it acts on. That file needs no "Shared by" sentence.
- A skill that only an agent preloads has a `description` of one short sentence.
- A file that no skill links, such as a `scenarios.md`, has no budget.
- The two size limits and the "Shared by" rule hold for every file. The other rules here hold for a file once a task
  writes or changes it.

## Plugin manifests

- Every plugin folder has `.claude-plugin/plugin.json` with a `name` equal to its folder and a `version`, and an entry
  in `.claude-plugin/marketplace.json` with `source` `./plugins/<name>`.
- Bump the version of every plugin you change, as `.agents/git-workflow.md#versions` says.
- A dependency on another plugin is declared in `plugin.json` and named in the plugin's `README.md` section.
