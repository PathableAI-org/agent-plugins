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
  [rule-writing](../plugins/formal-specs/skills/rule-writing/pairs.md)). A present-tense statement counts as a rule;
  "may" and "need not" mark advice. Steps stay imperative. Existing text changes only when a task touches it.

## Skills and agents

- A skill's `description` says when to use it, in one sentence an agent can match to a task, and does not overlap
  another skill's trigger without saying which wins.
- A skill an agent should never invoke directly, such as a role skill, sets `user-invocable: false`.
- An agent definition holds only what the agent needs that its preloaded skills do not, and names its core marker when
  it plays an orchestrate role.
- A new skill, agent or plugin gets its `README.md` row updated in the same pull request.

## Plugin manifests

- Every plugin folder has `.claude-plugin/plugin.json` with a `name` equal to its folder and a `version`, and an entry
  in `.claude-plugin/marketplace.json` with `source` `./plugins/<name>`.
- Bump the version of every plugin you change, as `.agents/git-workflow.md#versions` says.
- A dependency on another plugin is declared in `plugin.json` and named in the plugin's `README.md` section.
